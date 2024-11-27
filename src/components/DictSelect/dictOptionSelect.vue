<template>
    <div>
      <select v-model="selectedValue">
        <option v-for="(value, key) in dict" :value="key">{{ value }}</option>
      </select>
    </div>
  </template>
  <script>
  import { listData, getDicts } from "@/api/system/dict/data";
  export default {
    props: {
      dictName: {
        type: String,
        required: true
      }
    },
    data() {
      return {
        selectedValue: null,
        queryParams: {dictType: this.dictName},
        dict: {}
      };
    },
    created() {      
        this.getDictionary(this.dictName);
    },
    methods: {
      getDictionary(name) {
        getDicts(this.queryParams).then(response => {
            this.dict = response.rows;
        });
      }
    }
  };
  </script>