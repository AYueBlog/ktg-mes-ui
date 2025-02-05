<template>
  <div class="app-container">
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <el-row>
        <el-col :span="8">
          <el-form-item label="出库单编号" prop="salseCode">
            <el-input v-model="form.salseCode" placeholder="请输入出库单编号" />
          </el-form-item>
        </el-col>
        <el-col :span="4">
          <el-form-item  label-width="80">
            <el-switch v-model="autoGenFlag"
                       active-color="#13ce66"
                       active-text="自动生成"
                       @change="handleAutoGenChange(autoGenFlag)" v-if="optType != 'view' && form.status =='PREPARE'">
            </el-switch>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="出库单名称" prop="salseName">
            <el-input v-model="form.salseName" placeholder="请输入出库单名称" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="销售订单编号" prop="soCode">
            <el-input v-model="form.soCode" placeholder="请输入销售订单编号" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户编码" prop="clientCode">
            <el-input v-model="form.clientCode" placeholder="请输入客户编码" >
              <el-button slot="append" @click="handleSelectClient" icon="el-icon-search"></el-button>
            </el-input>
            <ClientSelect ref="clientSelect" @onSelected="onClientSelected" > </ClientSelect>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="客户名称" prop="clientName">
            <el-input v-model="form.clientName" readonly="readonly"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>

        <el-col :span="8">
          <el-form-item label="出库日期" prop="salseDate">
            <el-date-picker clearable
                            v-model="form.salseDate"
                            type="date"
                            value-format="yyyy-MM-dd"
                            placeholder="请选择出库日期">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="单据状态" prop="status">
            <el-select v-model="form.status" disabled placeholder="请选择单据状态">
              <el-option
                v-for="dict in dict.type.mes_order_status"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-divider v-if="form.salseId !=null" content-position="center">物料信息</el-divider>
    <el-card shadow="always" v-if="form.salseId !=null" class="box-card">
      <Productsalseline ref="line" :salseId="form.salseId" :warehouseId="form.warehouseId" :locationId="form.locationId" :areaId="form.areaId" :optType="optType"></Productsalseline>
    </el-card>
  </div>
</template>

<script>
import {genCode} from "@/api/system/autocode/rule";
import Productsalseline from "@/views/mes/wm/productsalse/line.vue";
import ClientSelect from "@/components/clientSelect/single.vue";
import {getProductsalse} from "@/api/mes/wm/productsalse";

export default {
  name: "itemForm",
  components: {ClientSelect, Productsalseline},
  dicts: ['sys_yes_no','mes_item_product', 'mes_order_status'],
  data() {
    return {
      salseId: '',
      // 销售出库数据
      form: {},
      //自动生成物料编码标识
      autoGenFlag: false,
      //弹框的操作类型 view add edit
      optType: undefined,
      // 表单校验
      rules: {
        salseCode: [
          { required: true, message: "出库单编号不能为空", trigger: "blur" },
          { max: 64, message: "字段过长", trigger: "blur" }
        ],
        salseName: [
          { required: true, message: "出库单名称不能为空", trigger: "blur" },
          { max: 100, message: "字段过长", trigger: "blur" }
        ],
        clientCode: [
          { required: true, message: "请指定客户", trigger: "blur" }
        ],
        salseDate: [
          { required: true, message: "请选择出库日期", trigger: "blur" }
        ],
        remark: [
          { max: 250, message: '长度必须小于250个字符', trigger: 'blur' }
        ]
      }
    };
  },
  created() {
    this.salseId = this.$route.query.id
    this.getProdectsalseForm(this.salseId)
  },
  watch: {
    '$route.query.id': {
      handler(newVal, oldVal) {
        if (newVal != undefined) {
          this.salseId = newVal
          this.getProdectsalseForm(this.salseId)
        }
      },
      deep: true
    }
  },
  methods: {
    getProdectsalseForm(salseId) {
      getProductsalse(salseId).then(response => {
        this.form = response.data;
        this.warehouseInfo[0] = response.data.warehouseId;
        this.warehouseInfo[1] = response.data.locationId;
        this.warehouseInfo[2] = response.data.areaId;
        this.optType = "view";
      });
    },
    handleSelectClient(){
      this.$refs["form"].clearValidate()
      this.$refs.clientSelect.handleOpen(this.form.clientId)
    },
    //客户选择弹出框
    onClientSelected(obj){
      if(obj != undefined && obj != null){
        this.form.clientId = obj.clientId;
        this.form.clientCode = obj.clientCode;
        this.form.clientName = obj.clientName;
      }
    },
    //自动生成物料编码
    handleAutoGenChange(autoGenFlag){
      if(autoGenFlag){
        genCode('PRODUCTSALSE_CODE').then(response =>{
          this.form.salseCode = response;
        });
      }else{
        this.form.salseCode = null;
      }
    }
  }
};
</script>
