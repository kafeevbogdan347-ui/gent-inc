var Asoshik = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var followups_exports = {};
  __export(followups_exports, {
    eveningNudge: () => eveningNudge,
    followupSuggestions: () => followupSuggestions
  });
  const MATH = /[=^√∫∑]|\d\s*[+\-*/×÷]\s*\d|уравнен|формул|реши|задач|дроб|ответ:/i;
  const TEXT = /сочинени|эссе|изложени|абзац|текст|стих|план/i;
  const LEARN = /потому что|это значит|определение|называется|правило|закон|кратко:|итак/i;
  function followupSuggestions(botText, opts = {}) {
    const t = (botText || "").trim();
    if (t.length < 20 && !opts.hasWidgets) return [];
    const out = [{ label: "\u{1FA84} \u041E\u0431\u044A\u044F\u0441\u043D\u0438 \u043F\u0440\u043E\u0449\u0435", prompt: "\u041E\u0431\u044A\u044F\u0441\u043D\u0438 \u0442\u043E \u0436\u0435 \u0441\u0430\u043C\u043E\u0435 \u043F\u0440\u043E\u0449\u0435, \u043A\u0430\u043A \u0431\u0443\u0434\u0442\u043E \u043C\u043D\u0435 10 \u043B\u0435\u0442" }];
    if (MATH.test(t) || opts.hadPhoto) {
      out.push({ label: "\u{1F9EE} \u0414\u0430\u0439 \u043F\u043E\u0445\u043E\u0436\u0443\u044E \u0437\u0430\u0434\u0430\u0447\u0443", prompt: "\u0414\u0430\u0439 \u043F\u043E\u0445\u043E\u0436\u0443\u044E \u0437\u0430\u0434\u0430\u0447\u0443, \u0447\u0442\u043E\u0431\u044B \u044F \u0440\u0435\u0448\u0438\u043B \u0435\u0451 \u0441\u0430\u043C, \u0430 \u0442\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0448\u044C" });
      out.push({ label: "\u2705 \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043C\u043E\u0451 \u0440\u0435\u0448\u0435\u043D\u0438\u0435", prompt: "\u042F \u0440\u0435\u0448\u0443 \u0441\u0430\u043C \u0438 \u043D\u0430\u043F\u0438\u0448\u0443 \u043E\u0442\u0432\u0435\u0442, \u0430 \u0442\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u044C \u0438 \u0441\u043A\u0430\u0436\u0438, \u0433\u0434\u0435 \u043E\u0448\u0438\u0431\u043A\u0430" });
    } else if (TEXT.test(t)) {
      out.push({ label: "\u2702\uFE0F \u0421\u0434\u0435\u043B\u0430\u0439 \u043A\u043E\u0440\u043E\u0447\u0435", prompt: "\u0421\u0434\u0435\u043B\u0430\u0439 \u044D\u0442\u043E \u043A\u043E\u0440\u043E\u0447\u0435, \u043E\u0441\u0442\u0430\u0432\u044C \u0433\u043B\u0430\u0432\u043D\u043E\u0435" });
      out.push({ label: "\u{1F4DD} \u0423\u043B\u0443\u0447\u0448\u0438 \u0442\u0435\u043A\u0441\u0442", prompt: "\u0423\u043B\u0443\u0447\u0448\u0438 \u0442\u0435\u043A\u0441\u0442: \u0438\u0441\u043F\u0440\u0430\u0432\u044C \u043E\u0448\u0438\u0431\u043A\u0438 \u0438 \u0441\u043A\u0430\u0436\u0438, \u0447\u0442\u043E \u043F\u043E\u043C\u0435\u043D\u044F\u043B" });
    } else {
      out.push({ label: "\u{1F4A1} \u041F\u0440\u0438\u0432\u0435\u0434\u0438 \u043F\u0440\u0438\u043C\u0435\u0440", prompt: "\u041F\u0440\u0438\u0432\u0435\u0434\u0438 \u043F\u0440\u043E\u0441\u0442\u043E\u0439 \u043F\u0440\u0438\u043C\u0435\u0440 \u0438\u0437 \u0436\u0438\u0437\u043D\u0438" });
      if (LEARN.test(t) || t.length > 200) out.push({ label: "\u{1F3AF} \u041C\u0438\u043D\u0438-\u0442\u0435\u0441\u0442", prompt: "\u0421\u0434\u0435\u043B\u0430\u0439 \u043C\u0438\u043D\u0438-\u0442\u0435\u0441\u0442 \u0438\u0437 3 \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432 \u043F\u043E \u044D\u0442\u043E\u043C\u0443 \u043E\u0442\u0432\u0435\u0442\u0443" });
    }
    out.push({ label: "\u{1F4CC} \u041A\u0440\u0430\u0442\u043A\u043E \u0437\u0430\u043F\u043E\u043C\u043D\u0438\u0442\u044C", prompt: "\u0412\u044B\u043F\u0438\u0448\u0438 \u0441\u0430\u043C\u043E\u0435 \u0433\u043B\u0430\u0432\u043D\u043E\u0435 \u0438\u0437 \u044D\u0442\u043E\u0433\u043E \u0432 3 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u043F\u0443\u043D\u043A\u0442\u0430, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043F\u043E\u043C\u043D\u0438\u0442\u044C" });
    return out.slice(0, 4);
  }
  function eveningNudge(hwTomorrow, hm, fromHm = "16:00") {
    const subs = hwTomorrow.filter(Boolean);
    if (!subs.length || hm < fromHm) return null;
    const list = subs.length > 3 ? `${subs.slice(0, 3).join(", ")} \u0438 \u0435\u0449\u0451 ${subs.length - 3}` : subs.join(", ");
    return {
      text: `\u041D\u0430 \u0437\u0430\u0432\u0442\u0440\u0430 \u043D\u0435 \u0441\u0434\u0435\u043B\u0430\u043D\u043E: ${list}.`,
      prompt: `\u041F\u043E\u043C\u043E\u0433\u0438 \u0441\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0435\u0447\u0435\u0440: \u043D\u0430 \u0437\u0430\u0432\u0442\u0440\u0430 \u043D\u0435 \u0441\u0434\u0435\u043B\u0430\u043D\u043E \u0414\u0417 \u043F\u043E \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430\u043C: ${subs.join(", ")}. \u0421 \u0447\u0435\u0433\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u0438 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043E\u0442\u0432\u0435\u0441\u0442\u0438?`
    };
  }
  return __toCommonJS(followups_exports);
})();
