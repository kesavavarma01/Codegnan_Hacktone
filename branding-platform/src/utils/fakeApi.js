const KEYS = {
  ASSETS: 'bp_assets_v1',
  APPS: 'bp_apps_v1',
  MESSAGES: 'bp_messages_v1'
}
const delay = ms => new Promise(r=>setTimeout(r, ms))
const read = (k) => JSON.parse(localStorage.getItem(k) || '[]')
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))

export const fakeApi = {
  async getAssets(){ await delay(200); return read(KEYS.ASSETS) },
  async uploadAsset(asset){ const items = read(KEYS.ASSETS); items.unshift(asset); write(KEYS.ASSETS, items); await delay(200); return asset },
  async updateAsset(id, patch){ const items = read(KEYS.ASSETS); const idx = items.findIndex(a=>a.id===id); if(idx===-1) return null; items[idx] = {...items[idx], ...patch}; write(KEYS.ASSETS, items); await delay(150); return items[idx] },
  async deleteAsset(id){ let items = read(KEYS.ASSETS); items = items.filter(a=>a.id!==id); write(KEYS.ASSETS, items); await delay(150); return true },
  async getApplications(){ await delay(200); return read(KEYS.APPS) },
  async saveApplication(app){ const arr = read(KEYS.APPS); arr.unshift(app); write(KEYS.APPS, arr); await delay(200); return app },
  async updateApplication(id, patch){ const arr = read(KEYS.APPS); const i = arr.findIndex(x=>x.id===id); if(i>=0){ arr[i] = {...arr[i], ...patch}; write(KEYS.APPS, arr); await delay(150); return arr[i] } return null },
  async sendMessage(msg){ const m = read(KEYS.MESSAGES); m.unshift(msg); write(KEYS.MESSAGES, m); await delay(150); return true }
}