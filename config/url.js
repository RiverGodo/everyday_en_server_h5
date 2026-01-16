let env = process.env.NODE_ENV
const PRO_URL = '//api.tledu100.com/everyday_en/'
const TEST_URL = '//api.xuege100.com/everyday_en_test'
// const TEST_URL = 'http://192.168.6.50:7152/everyday_en_test'
const DEV_URL = '//api.xuege100.com/everyday_en_test'
// const DEV_URL = 'http://192.168.6.50:7152/everyday_en_test'


export default env === 'production' ? PRO_URL : env === 'testing' ? TEST_URL : DEV_URL
