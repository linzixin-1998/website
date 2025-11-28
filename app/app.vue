<template>
  <div>
    <h1>{{ $t('hello', { name: 'vue-i18n' }) }}</h1>
      <NuxtPage></NuxtPage>
  </div>
</template>


<script setup lang="ts">
// 访问项目中的 Nuxt 配置
const appConfig = useAppConfig()

const appStore = useAppStore()

console.log(appConfig)
console.log(appStore.name)


// 在页面、组件和插件中，您可以使用 useAsyncData 来访问异步返回的数据；

const { data, pending, error, refresh } = await useAsyncData(
  'mountains',
  () => $fetch('https://api.nuxtjs.dev/mountains')
)
</script>