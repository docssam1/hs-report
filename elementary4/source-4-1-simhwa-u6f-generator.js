// u6f audit finding: a generated 5-multiple sequence must end on a multiple of 5.
// Keep the existing generator and its counts; normalize only its displayed inclusive last term for this type.
(function (root) {
  "use strict";
  const api = root.HSE_GENERATORS;
  const id = "4-1-u6-t6-6";
  const flag = "__simhwaU6fFiveMultipleEndpointInstalled";
  if (!api || typeof api.generate !== "function" || api[flag]) return;
  const previous = api.generate;
  const normalize = value => String(value || "")
    .replace(/(5\s*의\s*배수를\s*5,\s*10,\s*15,\s*…\s*,\s*)(\d+)(\s*까지)/gu, (_, before, raw, after) => {
      const end = Math.floor(Number(raw) / 5) * 5;
      return end >= 5 && end !== Number(raw) ? `${before}${end}${after}` : `${before}${raw}${after}`;
    })
    .replace(/(5부터\s*)(\d+)(까지\s*5씩\s*커지는\s*수)/gu, (_, before, raw, after) => {
      const end = Math.floor(Number(raw) / 5) * 5;
      return end >= 5 && end !== Number(raw) ? `${before}${end}${after}` : `${before}${raw}${after}`;
    });
  api.generate = function (...args) {
    const type = args[0];
    const generated = previous.apply(this, args);
    if (type?.id !== id || !generated || typeof generated !== "object") return generated;
    const prompt = normalize(generated.prompt);
    const solution = normalize(generated.solution);
    if (prompt === generated.prompt && solution === generated.solution) return generated;
    return { ...generated, prompt, solution };
  };
  Object.defineProperty(api, flag, { value: true, configurable: false });
})(window);
