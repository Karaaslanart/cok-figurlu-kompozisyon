/**
 * SCORM 1.2 & SCORM 2004 LMS API Wrapper (EBA / Moodle uyumlu)
 *  - Yarım bırakıldığında cmi.core.exit = "suspend" -> tekrar açıldığında kaldığı yerden devam eder
 *  - Tamamlandığında cmi.core.exit = "" -> tekrar açıldığında sıfırdan başlar (completed durumu korunur)
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "yegitek26gs120201_scorm_state_v1";

  const bridge = {
    version: null,
    api: null,
    initialized: false,
    terminated: false,
    startTimeMs: Date.now(),
    debug: false
  };

  function log() {
    if (!bridge.debug || !global.console) return;
    const args = Array.prototype.slice.call(arguments);
    args.unshift("[SCORM]");
    console.log.apply(console, args);
  }

  function findApiInWindow(win) {
    let attempts = 0;
    let current = win;
    while (current && attempts < 10) {
      try {
        if (current.API) return { api: current.API, version: "1.2" };
        if (current.API_1484_11) return { api: current.API_1484_11, version: "2004" };
        if (current.parent && current.parent !== current) current = current.parent;
        else break;
      } catch (_) {
        break;
      }
      attempts++;
    }
    return null;
  }

  function discoverApi() {
    let found = findApiInWindow(global);
    if (!found && global.opener) {
      try {
        found = findApiInWindow(global.opener);
      } catch (_) {}
    }
    return found;
  }

  function formatScorm12Time(ms) {
    const totalCentis = Math.max(0, Math.floor(ms / 10));
    const centis = totalCentis % 100;
    const totalSec = Math.floor(totalCentis / 100);
    const secs = totalSec % 60;
    const totalMin = Math.floor(totalSec / 60);
    const mins = totalMin % 60;
    const hours = Math.floor(totalMin / 60);
    const pad = function (n, len) { return String(n).padStart(len, "0"); };
    return pad(hours, 4) + ":" + pad(mins, 2) + ":" + pad(secs, 2) + "." + pad(centis, 2);
  }

  function formatScorm2004Time(ms) {
    const totalSec = Math.max(0, ms / 1000);
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = (totalSec % 60).toFixed(2);
    return "PT" + hours + "H" + mins + "M" + secs + "S";
  }

  function getValue(key) {
    if (!bridge.initialized || !bridge.api) return "";
    try {
      return bridge.version === "1.2"
        ? bridge.api.LMSGetValue(key) || ""
        : bridge.api.GetValue(key) || "";
    } catch (_) {
      return "";
    }
  }

  function setValue(key, val) {
    if (!bridge.initialized || !bridge.api) return false;
    try {
      const strVal = String(val);
      log("SetValue", key, "=", strVal);
      return bridge.version === "1.2"
        ? bridge.api.LMSSetValue(key, strVal) === "true"
        : bridge.api.SetValue(key, strVal) === "true";
    } catch (_) {
      return false;
    }
  }

  function commit() {
    if (!bridge.initialized || !bridge.api) return false;
    try {
      return bridge.version === "1.2"
        ? bridge.api.LMSCommit("") === "true"
        : bridge.api.Commit("") === "true";
    } catch (_) {
      return false;
    }
  }

  function init(options) {
    bridge.debug = Boolean(options && options.debug);
    bridge.startTimeMs = Date.now();
    bridge.terminated = false;

    const found = discoverApi();
    if (found) {
      bridge.api = found.api;
      bridge.version = found.version;
      try {
        const res =
          bridge.version === "1.2"
            ? bridge.api.LMSInitialize("")
            : bridge.api.Initialize("");
        bridge.initialized = res === "true" || res === true;
        if (bridge.initialized) {
          if (bridge.version === "1.2") {
            const st = getValue("cmi.core.lesson_status");
            if (!st || st === "not attempted") setValue("cmi.core.lesson_status", "incomplete");
            setValue("cmi.core.score.min", "0");
            setValue("cmi.core.score.max", "100");
          } else {
            const st = getValue("cmi.completion_status");
            if (!st || st === "not attempted" || st === "unknown") setValue("cmi.completion_status", "incomplete");
            setValue("cmi.score.min", "0");
            setValue("cmi.score.max", "100");
          }
          commit();
        }
      } catch (_) {
        bridge.version = "standalone";
        bridge.initialized = false;
      }
    } else {
      bridge.version = "standalone";
      bridge.initialized = false;
    }
    return bridge.version;
  }

  function loadProgress() {
    if (bridge.initialized && bridge.version === "1.2") {
      const status = getValue("cmi.core.lesson_status");
      const mode = getValue("cmi.core.lesson_mode");
      return {
        location: getValue("cmi.core.lesson_location"),
        suspendData: getValue("cmi.suspend_data"),
        status: status,
        lessonMode: mode,
        isCompleted: status === "completed" || status === "passed" || mode === "review"
      };
    }
    if (bridge.initialized && bridge.version === "2004") {
      const completion = getValue("cmi.completion_status");
      const success = getValue("cmi.success_status");
      const mode = getValue("cmi.mode");
      return {
        location: getValue("cmi.location"),
        suspendData: getValue("cmi.suspend_data"),
        status: completion,
        lessonMode: mode,
        isCompleted: completion === "completed" || success === "passed" || mode === "review"
      };
    }

    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          location: parsed.location || "",
          suspendData: parsed.suspendData || "",
          status: parsed.status || "",
          lessonMode: "normal",
          isCompleted: parsed.status === "completed" || parsed.status === "passed"
        };
      }
    } catch (_) {}
    return null;
  }

  function saveProgress(data) {
    const elapsedMs = Date.now() - bridge.startTimeMs;
    const scorePct = Math.max(0, Math.min(100, Number(data.scorePercent || 0)));
    const targetStatus = data.completed ? (data.completionStatus || "completed") : "incomplete";

    if (bridge.initialized && bridge.version === "1.2") {
      const prevStatus = getValue("cmi.core.lesson_status");
      const alreadyCompleted = prevStatus === "completed" || prevStatus === "passed";
      if (!alreadyCompleted) {
        setValue("cmi.core.lesson_status", targetStatus);
        setValue("cmi.core.score.raw", String(scorePct));
      }
      const finalCompleted = alreadyCompleted || Boolean(data.completed);
      setValue("cmi.core.lesson_location", data.location || "");
      setValue("cmi.suspend_data", data.suspendData || "");
      setValue("cmi.core.session_time", formatScorm12Time(elapsedMs));
      setValue("cmi.core.exit", finalCompleted ? "" : "suspend");
      commit();
      return;
    }

    if (bridge.initialized && bridge.version === "2004") {
      const prevCompletion = getValue("cmi.completion_status");
      const alreadyCompleted = prevCompletion === "completed";
      if (!alreadyCompleted) {
        setValue("cmi.progress_measure", (scorePct / 100).toFixed(2));
        setValue("cmi.score.raw", String(scorePct));
        setValue("cmi.score.scaled", (scorePct / 100).toFixed(2));
        setValue("cmi.completion_status", data.completed ? "completed" : "incomplete");
        if (data.completed && targetStatus === "passed") setValue("cmi.success_status", "passed");
      }
      const finalCompleted = alreadyCompleted || Boolean(data.completed);
      setValue("cmi.location", data.location || "");
      setValue("cmi.suspend_data", data.suspendData || "");
      setValue("cmi.session_time", formatScorm2004Time(elapsedMs));
      setValue("cmi.exit", finalCompleted ? "normal" : "suspend");
      commit();
      return;
    }

    try {
      global.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          location: data.location || "",
          suspendData: data.suspendData || "",
          scorePercent: scorePct,
          status: targetStatus
        })
      );
    } catch (_) {}
  }

  function terminate() {
    if (bridge.terminated) return;
    bridge.terminated = true;
    if (!bridge.initialized || !bridge.api) return;
    const elapsedMs = Date.now() - bridge.startTimeMs;
    try {
      if (bridge.version === "1.2") {
        setValue("cmi.core.session_time", formatScorm12Time(elapsedMs));
        commit();
        bridge.api.LMSFinish("");
      } else {
        setValue("cmi.session_time", formatScorm2004Time(elapsedMs));
        commit();
        bridge.api.Terminate("");
      }
    } catch (_) {}
    bridge.initialized = false;
  }

  global.ScormBridge = {
    init: init,
    loadProgress: loadProgress,
    saveProgress: saveProgress,
    terminate: terminate,
    getVersion: function () { return bridge.version; }
  };
})(window);
