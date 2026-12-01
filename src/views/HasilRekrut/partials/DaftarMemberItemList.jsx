import React, { useState } from "react";
import { LoadingIcon, Lucide, Tippy } from "@/base-components";
import { getAnggota, updateMemberToAdmin } from "@/utils/api";
import { Link } from "react-router-dom";
import DeleteMemberModal from "@/views/HasilRekrut/partials/deleteMember";
import logoStikom from "@/assets/images/logostikom.png"

export default function DaftarMemberItemList({ nomer, id, namaLengkap, aplikan, cama, mahasiswa,program,idTahunAjaran }) {
    const [loading, setLoading] = useState(false);
    const [deleteMemberModal, setDeleteMemberModal] = useState(false);

    const onSubmitEventHandler = async (event) => {
        event.preventDefault();
        setLoading(true);

        try {
            await updateMemberToAdmin(id);
            setMessage(`sukses update to admin ${namaLengkap}`);
            setStatus('success');
        } catch (error) {
            setMessage(error);
        } finally {
            setLoading(false);
            setAlert(true);
            getAnggota().then(({ data }) => {
                onAfterUpdateAdmin(data);
            });
        }
    }

    return (
        <>
            <tr>
                <td>{nomer + 1}</td>
                <td>

                    {namaLengkap}

                </td>
                <td>{aplikan}</td>
                <td>{cama}</td>
                <td>{mahasiswa}</td>
                <td>
                    <div className="ml-auto">
                        <Link to={`/detail/${id}/${'rekrut'}/${program}/${idTahunAjaran}`}>
                            <button className="btn btn-primary shadow-md mr-2">
                                Detail<Lucide icon="ChevronUp" className="w-4 h-4 ml-0.5" />
                            </button>
                        </Link>
                    </div>
                </td>
            </tr>
        </>
    )
}
