# medenh Repair Desk — one accepted app bug, $149

For founders with an exported Lovable or Bolt web project that has one reproducible bug: a broken form, route, build or small client-side state defect.

**[Service and scope](https://medenh.github.io/ai-app-repair/) · [Interactive before/after](https://medenh.github.io/ai-app-repair/demo/) · [Case study and test evidence](CASE-STUDY.md) · [Request a scope check](https://github.com/medenh/ai-app-repair/issues/new?template=repair-fit-check.yml)**

## What $149 covers

- One accepted symptom and written acceptance check, scoped before payment.
- A focused source patch or changed files.
- Verification results and explicit remaining limits.
- Setup, apply and rollback notes.
- One follow-up correction for the same agreed issue.

The delivery date is agreed after project inspection. The initial focus is React / Vite-style exported projects. No account passwords or secret keys are requested. Full rebuilds, new features, live payment/authentication changes, production deployment, ongoing support and security certification are outside this offer.

## Start with a non-confidential summary

Use the scope request above, or the local brief builder on the service page. GitHub issues are public: do not post private source, credentials or customer data. Agree a private project/file-transfer channel before sharing source. A scope request is not an order and does not start paid work.

After fit and source access are confirmed, agree one issue, acceptance check and delivery date in writing. The accepted project receives its $149 checkout. If the agreed repair cannot be delivered, the repair fee is refundable; mandatory consumer rights remain applicable. No instant repair or automatic turnaround is promised.

## Inspect a small repair

The demo deliberately includes a false-success form. After repair, the same failure keeps the input and permits a confirmed retry. The original JavaScript save stub is in memory; no network or database is involved. This is synthetic teaching code, not a customer project or a test run inside Lovable, Bolt or Supabase.

Seven executed Node tests passed. Read [the case](CASE-STUDY.md), [test output](evidence/node-tests.txt), [before](site/demo/before.mjs), [after](site/demo/after.mjs) and [tests](tests/repair.test.mjs).

```sh
node --test tests/repair.test.mjs
python3 -m http.server 4193 --bind 127.0.0.1 --directory site
```

Then open `http://127.0.0.1:4193/`. Node 20+ and Python 3 are sufficient; no package install or API key is needed for the demonstration.

## Disclosure and reuse

Independent service by medenh; not affiliated with Lovable or Bolt. Code analysis and changes may use AI assistance and are verified within the agreed scope. This demo and documentation were prepared with AI assistance. No client-results benchmark, platform certification or revenue outcome is claimed.

The original demonstration code and documentation in this repository are MIT licensed; see [LICENSE](LICENSE). That license covers this public example, not client code or a paid service engagement.
