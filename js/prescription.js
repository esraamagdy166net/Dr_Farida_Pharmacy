(()=>{
 const form=document.getElementById('prescriptionForm'); if(!form)return;
 const fileInput=document.getElementById('prescriptionFile'), fileName=document.getElementById('rxFileName'), status=document.getElementById('rxStatus'), button=document.getElementById('rxSubmit');
 fileInput.addEventListener('change',()=>{const f=fileInput.files[0];fileName.textContent=f?`${f.name} — ${(f.size/1024/1024).toFixed(2)} MB`:'JPG أو PNG أو WEBP أو PDF — بحد أقصى 10MB'});
 form.addEventListener('submit',async e=>{
  e.preventDefault(); status.className='rxStatus'; status.textContent='';
  const file=fileInput.files[0];
  if(!file){status.textContent='اختاري صورة الروشتة أو ملف PDF أولاً.';status.classList.add('error');return;}
  const allowed=['image/jpeg','image/png','image/webp','application/pdf'];
  if(!allowed.includes(file.type)||file.size>10*1024*1024){status.textContent='نوع الملف غير مدعوم أو حجمه أكبر من 10MB.';status.classList.add('error');return;}
  const data=new FormData(form); button.disabled=true;button.textContent='جاري إرسال الروشتة…';
  try{
   const response=await fetch('/api/prescription',{method:'POST',body:data,headers:{'Accept':'application/json'}});
   const result=await response.json().catch(()=>({}));
   if(!response.ok)throw new Error(result.message||'تعذر إرسال الروشتة حالياً. حاولي مرة أخرى.');
   status.textContent='وصلت الروشتة للصيدلية بنجاح. هنتواصل معاكي لتأكيد الطلب.';status.classList.add('success');form.reset();fileName.textContent='JPG أو PNG أو WEBP أو PDF — بحد أقصى 10MB';
  }catch(err){status.textContent=err.message||'حصلت مشكلة في الإرسال.';status.classList.add('error');}
  finally{button.disabled=false;button.textContent='إرسال الروشتة وتجهيز الأوردر';}
 });
})();
