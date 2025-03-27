import provider from "@/views/print/printtemplate/ProviderData";
import {hiprint} from 'vue-plugin-hiprint'

/**
 * hiprint初始化
 */
let hiprintTemplate
export const hiprintMixin = {
  data() {
    return {
      hiprintTemplate: null,
    };
  },
  mounted() {
    hiprint.init({
      providers: [provider],
    });
    this.hiprintTemplate = new hiprint.PrintTemplate();
  },
};
