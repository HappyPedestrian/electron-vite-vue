import { contextBridge } from 'electron'

contextBridge.exposeInMainWorld('test', {
  test: true
})
