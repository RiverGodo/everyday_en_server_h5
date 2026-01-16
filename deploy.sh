#!/bin/bash
echo "开始编译项目!"
npm run build
echo "开始上传静态资源到OSS!"
distPath="./public/dist"
ossPath="oss://tlw-web-static-file/everyday_en_server/dist"
ossutile64 cp $distPath $ossPath -r -u
echo "上传结束！"
echo "重新启动项目！"
pm2 restart everyday_en_server