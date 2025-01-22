<template>
  <div class="app-container">
    <el-table v-loading="loading" :data="recordList">
      <el-table-column label="出库单编号" align="center" prop="salseCode" width="120px" :show-overflow-tooltip="true" />
      <el-table-column label="出库单名称" align="center" prop="salseName" :show-overflow-tooltip="true" />
      <el-table-column label="销售订单编号" align="center" prop="soCode" />
      <el-table-column label="出库日期" align="center" prop="salseDate" width="120px" />
      <el-table-column label="产品编码" align="center" prop="itemCode" :show-overflow-tooltip="true" />
      <el-table-column label="产品名称" align="center" prop="itemName" :show-overflow-tooltip="true" />
      <el-table-column label="规格型号" align="center" prop="specification" />
      <el-table-column label="单位" align="center" prop="unitOfMeasure" />
      <el-table-column label="出库数量" align="center" prop="quantitySalse" />
      <el-table-column label="批次号" align="center" prop="batchCode" />
    </el-table>

    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
import {getSaleRecord} from "@/api/mes/wm/productsalse";

export default {
  name: "Bom",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 产品BOM关系表格数据
      recordList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
      },
    };
  },
  props: {
    optType: undefined,
    clientId: undefined
  },
  created() {
    this.getList(this.clientId);
  },
  methods: {
    handleOpen(vendorId) {
      this.getList(vendorId)
    },
    /** 获取表格数据 */
    getList(clientId) {
      this.loading = true;
      getSaleRecord(clientId).then(response => {
        this.recordList = response.data;
        this.loading = false;
      });
    },
  }
};
</script>
