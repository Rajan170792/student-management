import React from "react";
import { useParams } from "react-router-dom";

function EditStudent() {
  const { id } = useParams();
  return <h2>Edit Student {id}</h2>;
}

export default EditStudent;
