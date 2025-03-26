<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
import { PRINT_DICT } from '@/utils/print'
export default  {
  name:  'App',
    metaInfo() {
        return {
            title: this.$store.state.settings.dynamicTitle && this.$store.state.settings.title,
            titleTemplate: title => {
                return title ? `${title} - ${process.env.VUE_APP_TITLE}` : process.env.VUE_APP_TITLE
            }
        }
    },
  async created() {
    if(!hiprint.hiwebSocket.opened){
      hiprint.setConfig()
      hiprint.hiwebSocket.setHost(PRINT_DICT.PRINT_CLIENT_IP, PRINT_DICT.PRINT_CLIENT_TOKEN)
    }
  }
}
</script>
