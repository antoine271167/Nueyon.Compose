# Reproduce

From this directory use Node 22 and Git. Run these commands on the frozen checkout content.

```powershell
node study.cjs verify
node provenance.cjs
node analyze.cjs
node cases.cjs
node render.cjs
```

The archive already includes raw reviews and parsed records. Do not refresh the freeze. With a configured Copilot session, the original review commands were `node study.cjs inventory sufficiency narrative editorial` and `node study.cjs audit`. The process uses separate noninteractive sessions with tools disabled and caps each slot at two attempts. `node normalize.cjs` salvages exact-quote rows from invalid inventory records according to the logged operator normalization rules. Raw failures are retained. Historical inputs were left in their original committed paths.

From the repository root run `dotnet build src/Nueyon.Compose.slnx` followed by `dotnet test src/Nueyon.Compose.slnx --no-build`. SDK 10.0.404 built without errors or warnings. The application, infrastructure and host suites passed 303 tests. The domain test assembly reported zero discovered tests.
