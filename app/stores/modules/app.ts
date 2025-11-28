import { defineStore } from 'pinia'
import type { IAppState } from '@/types/stores/app'

const defaultAppState: IAppState = {
    name: 'website'
}

export const useAppStore = defineStore('app', {
    state: () =>
        ({
            ...defaultAppState
        }) as IAppState,
    getters: {},
    actions: {
        init() {

        },
    },
    persist: {
        storage: piniaPluginPersistedstate.localStorage(),
    },
})
