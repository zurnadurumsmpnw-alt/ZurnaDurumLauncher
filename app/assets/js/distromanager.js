const { DistributionAPI } = require('helios-core/common')
const ConfigManager = require('./configmanager')

const host = 'raw.' + 'githubusercontent' + '.com'
const path = '/zurnadurumsmpnw-alt/ZurnaDurumLauncher/master/distribution.json'
exports.REMOTE_DISTRO_URL = 'https://' + host + path

const api = new DistributionAPI(
    ConfigManager.getLauncherDirectory(),
    null,
    null,
    exports.REMOTE_DISTRO_URL,
    false
)

exports.DistroAPI = api
