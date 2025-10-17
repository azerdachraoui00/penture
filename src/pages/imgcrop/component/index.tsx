import { useState } from 'react';

import Cropper from './Cropper';
function index() {
  const [file,setSelectedFile]=useState<any>(null);
  const [croppedImage,setCroppedimage]=useState<any>(null)
  return (
    <>
    <input
      type="file"
      accept="image/*"
      onChange={(e:any) => {
        setSelectedFile(e.target.files[0]);
      }}
    />
    {croppedImage && <img src={croppedImage} alt="uploaded"></img>}
    {file &&  <Cropper imageToCrop={URL.createObjectURL(file)} croppedImage={(value:any)=>setCroppedimage(value)}/> }
    </>
  );
}

export default index;