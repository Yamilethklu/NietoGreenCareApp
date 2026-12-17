// EAS Update also needs NIETO_VARIANT because it runs outside EAS Build.
module.exports = ({ config }) => {
  const variant = process.env.NIETO_VARIANT;
  const profile = process.env.EAS_BUILD_PROFILE;
  if (variant && variant !== 'public-ios') throw new Error('Unknown NIETO_VARIANT');
  if (profile && variant && profile !== variant) throw new Error('Incompatible EAS profile');
  if ((profile || variant) !== 'public-ios') return config;

  return {
    ...config,
    scheme: 'nietogreencare-public',
    runtimeVersion: 'public-ios-' + config.version,
    ios: {
      ...config.ios,
      bundleIdentifier: 'com.klunderstudio.nietogreencare',
      buildNumber: '2',
    },
  };
};
