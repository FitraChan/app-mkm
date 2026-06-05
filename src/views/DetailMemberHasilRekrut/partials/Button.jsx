import React from "react";
import {Link} from "react-router-dom";

export default function Button({nama}) {

//console.log(nama);
    return (
        <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
            <div className="w-full sm:w-auto flex mt-4 sm:mt-0">
              {(nama == 'rekrut') ?     <Link to="/rekrut-member" className="btn btn-primary shadow-md mr-2">Kembali</Link> : <Link to="/daftar-member" className="btn btn-primary shadow-md mr-2">Kembali</Link>}
            </div>

        </div>
    );
}
