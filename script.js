// 获取元素
const fileInput = document.getElementById('fileInput');
const originImg = document.getElementById('originImg');
const resultImg = document.getElementById('resultImg');
const repairBtn = document.getElementById('repairBtn');

// 上传图片预览
fileInput.addEventListener('change', function(e){
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(event){
        originImg.innerHTML = `<img src="${event.target.result}" alt="原图">`;
    }
    reader.readAsDataURL(file);
})

// 模拟修复效果
repairBtn.addEventListener('click', function(){
    if(!originImg.querySelector('img')){
        alert('请先上传一张图片');
        return;
    }
    // 直接复用原图模拟修复，后期我教你接入真实AI高清接口
    resultImg.innerHTML = originImg.innerHTML;
    alert('免费版修复完成（带水印），开通会员解锁无水印超高清！');
})
