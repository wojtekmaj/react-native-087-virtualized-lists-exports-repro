# React Native 0.87 VirtualizedList exports warning reproducer

This public repository was created from the official
[`react-native-community/reproducer-react-native`](https://github.com/react-native-community/reproducer-react-native)
template. It uses `react-native@0.87.0` and renders a core `FlatList`.

Metro warns because `@react-native/virtualized-lists@0.87.0` imports
`react-native/src/private/featureflags/ReactNativeFeatureFlags`, but React
Native 0.87.0 does not list that subpath in its package `exports`.

## Reproduce without a simulator

```sh
cd ReproducerApp
npx yarn@1.22.22 install --frozen-lockfile
npx react-native bundle \
  --platform ios \
  --dev true \
  --entry-file index.js \
  --bundle-output /tmp/ReproducerApp.jsbundle \
  --assets-dest /tmp/ReproducerApp-assets
```

Metro completes the bundle after emitting this warning (the local path is
normalized here):

```text
WARN  Attempted to import the module "/path/to/ReproducerApp/node_modules/react-native/src/private/featureflags/ReactNativeFeatureFlags" which is not listed in the "exports" of "/path/to/ReproducerApp/node_modules/react-native" under the requested subpath "./src/private/featureflags/ReactNativeFeatureFlags". Falling back to file-based resolution. Consider updating the call site or asking the package maintainer(s) to expose this API.
```

The same warning also appears when starting Metro and running the app normally
on iOS.
