/* All documents are processed in memory on the guest's device. */
(function(){
  const A4=[595.28,841.89];
  async function imageBytes(file){
    const url=URL.createObjectURL(file);
    try{
      const img=new Image();img.src=url;await img.decode();
      const scale=Math.min(1,3000/Math.max(img.naturalWidth,img.naturalHeight));
      const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
      const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
      const blob=await new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(Error('Image conversion failed')),'image/jpeg',.94));return await blob.arrayBuffer();
    }finally{URL.revokeObjectURL(url)}
  }
  function wrap(ctx,text,width){
    const lines=[];for(const para of String(text).split(/\r?\n/)){
      let line='';for(const word of para.split(/\s+/)){
        if(line&&ctx.measureText(line+' '+word).width>width){lines.push(line);line=''}
        if(ctx.measureText(word).width>width){
          for(const ch of (typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(word),v=>v.segment):Array.from(word))){
            if(line&&ctx.measureText(line+ch).width>width){lines.push(line);line=''}line+=ch;
          }
        }else line+=(line?' ':'')+word;
      }lines.push(line);
    }return lines;
  }
  async function summary(doc,details){
    if(document.fonts)await document.fonts.ready;
    const canvas=document.createElement('canvas');canvas.width=1190;canvas.height=1684;const ctx=canvas.getContext('2d');
    const font=details.hindi?' "Noto Sans Devanagari", "Noto Serif Devanagari", sans-serif':' Georgia, serif';
    const bodyFont='36px'+font;let y=0;
    function pageStart(){
      ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,1190,1684);
      ctx.strokeStyle='#ad945b';ctx.lineWidth=2;ctx.strokeRect(55,55,1080,1574);
      ctx.textAlign='center';ctx.fillStyle='#586344';ctx.font='54px'+font;ctx.fillText(details.title,595,160);
      ctx.strokeStyle='#ad945b';ctx.beginPath();ctx.moveTo(135,210);ctx.lineTo(1055,210);ctx.stroke();ctx.textAlign='left';y=290;
    }
    async function pageEnd(){
      const png=await doc.embedPng(canvas.toDataURL('image/png'));const p=doc.addPage(A4);p.drawImage(png,{x:0,y:0,width:A4[0],height:A4[1]});
    }
    pageStart();
    for(const [label,value] of details.rows){
      if(y>1400){await pageEnd();pageStart()}
      ctx.fillStyle='#8b683c';ctx.font='bold 30px'+font;ctx.fillText(label,120,y);y+=57;
      ctx.fillStyle='#39432e';ctx.font=bodyFont;const lines=wrap(ctx,value,950);
      for(const line of lines){if(y>1515){await pageEnd();pageStart();ctx.fillStyle='#39432e';ctx.font=bodyFont}ctx.fillText(line,120,y);y+=53}
      y+=40;
    }
    await pageEnd();
  }
  window.buildWeddingRsvpPdf=async function(details,files){
    if(!window.PDFLib)throw Error('PDF tools could not load');
    const doc=await PDFLib.PDFDocument.create();await summary(doc,details);
    for(const file of files){
      try{
        if(file.type==='application/pdf'||/\.pdf$/i.test(file.name)){
          const src=await PDFLib.PDFDocument.load(await file.arrayBuffer());if(!src.getPageCount())throw Error('Empty PDF');
          for(const page of await doc.copyPages(src,src.getPageIndices()))doc.addPage(page);
        }else{
          const image=await doc.embedJpg(await imageBytes(file));const size=image.width>image.height?[A4[1],A4[0]]:A4;
          const p=doc.addPage(size), fit=image.scaleToFit(size[0]-56,size[1]-56);
          p.drawImage(image,{x:(size[0]-fit.width)/2,y:(size[1]-fit.height)/2,width:fit.width,height:fit.height});
        }
      }catch(err){const e=Error('Could not read '+file.name);e.fileName=file.name;throw e}
    }
    doc.setTitle('Naman & Kunika - RSVP');const bytes=await doc.save();return new File([bytes],'Naman-Kunika-RSVP.pdf',{type:'application/pdf'});
  };
})();
