import React from "react";
import { useQueryParams } from "../../hooks/useQueryParams";

const BildPlayEnhanced = () => {
  const params: any = useQueryParams();
  console.log(params);
  return (
    <>
      {params.hl}
      <div>play</div>
    </>
  );
};

export default BildPlayEnhanced;
