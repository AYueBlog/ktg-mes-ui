import { Message } from "element-ui";

export const PRINT_DICT = {
  PRINT_CLIENT_IP: "192.168.1.20:17521",
  PRINT_CLIENT_TOKEN: "123456",
  PRINT_NAME: "POSTEK C168/300s",
}

/**
 * 直接打印（使用Hiprint客户端打印）
 * @param printTemplate 打印模板
 * @param  printData 打印数据
 * @param  hiprintTemplate hiprint模板
 */
export function print(printTemplate, printData, hiprintTemplate) {
  if (hiprintTemplate) {
    try {
      // 将打印模板封装
      hiprintTemplate.update(JSON.parse(printTemplate));
      if (window.hiwebSocket.opened) {
        hiprintTemplate.print2(printData, {printer: PRINT_DICT.PRINT_NAME, title: 'hiprint测试打印'});
        Message.success("打印成功")
        return
      }
      Message.error('客户端未连接,无法直接打印')
    } catch (e) {
      Message.error(`更新失败: ${e}`)
    }
  }
}
