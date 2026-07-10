import { Platform } from "react-native"

export const BASE_URL = Platform.OS === 'android' ? 'http://192.168.31.161:3000/api' : 'http://localhost:3000/api'
export const SOCKET_URL = Platform.OS === 'android' ? 'http://192.168.31.161:3000' : 'http://localhost:3000'
export const GOOGLE_MAP_API = "AIzaSyB7SheK07rcnvteUUIfn-_exHQODORRoFQ"
export const BRANCH_ID = '6a4f7d9ede2af0ebb817a20b'

// USE YOUR NETWORK IP OR HOSTED URL
//export const BASE_URL = 'http://172.20.10.4:3000/api'
// export const SOCKET_URL = 'http://172.20.10.4:3000'

