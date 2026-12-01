import React, { useEffect, useState } from "react";
import { Lucide, Modal, ModalBody } from "@/base-components";
import { getBonusPdfDetail, getDetailBonus } from "@/utils/api";
import DetailBonus from "@/views/BonusMember/partials/DetailBonus";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { parseInt } from "lodash";
import formatRupiah from "@/utils/FormatRupiah";

export default function BonusList({ bonus, program, idTahunAjaran }) {

    const [detailModal, setDetailModal] = useState(false);
    const [detailBonus, setDetailBonus] = useState([]);
    const [detailBonusPdf, setDetailBonusPdf] = useState([]);

    // Normalisasi response API menjadi array
    const normalizeArray = (response) => {
        if (Array.isArray(response)) {
            return response;
        }

        if (Array.isArray(response?.data)) {
            return response.data;
        }

        if (Array.isArray(response?.data?.data)) {
            return response.data.data;
        }

        return [];
    };
//console.log("idTahunAjaran", idTahunAjaran)
    // Mengambil detail bonus
    useEffect(() => {

        const fetchData = async () => {

            try {

                const response = await getDetailBonus(
                    bonus?.gelombang,
                    program,
                    idTahunAjaran
                );

                console.log("Response Detail Bonus:", response.data);

                const result = normalizeArray(response.data);

                setDetailBonus(result);

                const responsePdf = await getBonusPdfDetail(
                    program,
                    idTahunAjaran
                );

                console.log("Response Bonus PDF:", responsePdf.data);

                const resultPdf = normalizeArray(responsePdf.data);

                setDetailBonusPdf(resultPdf);

            } catch (error) {

                console.error("Gagal mengambil detail bonus:", error);

                setDetailBonus([]);
                setDetailBonusPdf([]);

            }

        };

        fetchData();

    }, [program, bonus?.gelombang, idTahunAjaran]);


    // Cetak PDF
    const handlePdfDonwload = () => {

        if (!Array.isArray(detailBonus) || detailBonus.length === 0) {
            alert("Data bonus tidak tersedia.");
            return;
        }

        const pdf = new jsPDF();

        autoTable(pdf, {

            head: [
                ['nomer', 'gelombang', 'nama', 'bonus']
            ],

            body: detailBonus.map((item, index) => [

                index + 1,

                program == 2
                    ? item?.gelombang?.str_nm_gel ?? ''
                    : item?.aplikan?.gelombang?.str_nm_gel ?? '',

                program == 2
                    ? item?.str_nm_cm ?? ''
                    : item?.aplikan?.str_nm_aplikan ?? '',

                program == 2
                    ? item?.bonus_gelombang_reg == 0
                        ? parseInt(item?.bonus_daftar_reg?.bonus_daftar ?? 0)
                        : parseInt(item?.bonus_gelombang_reg?.bonus_registrasi ?? 0)

                    : item?.aplikan?.bonus_gelombang_reg == 0
                        ? 0
                        : parseInt(
                            item?.aplikan?.bonus_gelombang_reg?.bonus_registrasi ?? 0
                        )

            ]),

            tableWidth: '100%'

        });

        pdf.text("Daftar Bonus", 13, 10);

        pdf.save('bonus.pdf');

    };


    return (

        <>

            <tr>

                <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                    {bonus.thn_ajaran}
                </td>

                <td className="lg:text-center border-b dark:border-darkmode-400 w-32">
                    {bonus.gelombang}
                </td>

                <td className="lg:text-center border-b dark:border-darkmode-400 w-32">

                    {
                        program == 2
                            ? (
                                bonus.bonus_gel
                                    ? bonus.bonus_gel
                                    : formatRupiah(
                                        bonus.bonus_daftar_mahasiswa.toString(),
                                        "Rp "
                                    )
                            )
                            : (
                                formatRupiah(
                                    bonus.bonus_daftar_mahasiswa.toString(),
                                    "Rp "
                                )
                            )
                    }

                </td>

                <td className="lg:text-center border-b dark:border-darkmode-400 w-32 font-medium">

                    <button
                        className="btn btn-primary shadow-md mr-2"
                        onClick={() => setDetailModal(true)}
                    >
                        Detail
                        <Lucide
                            icon="ChevronUp"
                            className="w-4 h-4 ml-0.5"
                        />
                    </button>

                    <button
                        className="btn btn-warning text-white shadow-md mr-2"
                        onClick={handlePdfDonwload}
                    >
                        Cetak
                        <Lucide
                            icon="Book"
                            className="w-4 h-4 ml-0.5"
                        />
                    </button>

                </td>

            </tr>


            {/* Modal Detail Bonus */}

            <Modal
                size="modal-xl"
                show={detailModal}
                onHidden={() => {
                    setDetailModal(false);
                }}
            >

                <ModalBody className="p-5 text-center">

                    <a
                        onClick={() => {
                            setDetailModal(false);
                        }}
                        className="absolute right-0 top-0 mt-3 mr-3"
                        href="#"
                    >
                        <Lucide
                            icon="X"
                            className="w-8 h-8 text-slate-400"
                        />
                    </a>


                    <div className="sm:px-5 py-10 sm:py-20">

                        <div className="overflow-x-auto">

                            <table className="table">

                                <thead>

                                    <tr>

                                        <th className="border-b-2 dark:border-darkmode-400 whitespace-nowrap">
                                            NAMA
                                        </th>

                                        <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                            EMAIL
                                        </th>

                                        <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                            GELOMBANG
                                        </th>

                                        <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                            FEE GELOMBANG
                                        </th>

                                        <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                            TANGGAL DAFTAR
                                        </th>

                                        <th className="border-b-2 dark:border-darkmode-400 text-right whitespace-nowrap">
                                            SUB TOTAL
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {
                                        Array.isArray(detailBonus) && detailBonus.length > 0
                                            ? detailBonus.map((data, index) => (

                                                <DetailBonus
                                                    key={data.id ?? index}
                                                    detailBonus={data}
                                                    program={program}
                                                    idTahunAjaran={idTahunAjaran}
                                                />

                                            ))
                                            : (
                                                <tr>
                                                    <td
                                                        colSpan="6"
                                                        className="text-center py-5"
                                                    >
                                                        Data bonus tidak ditemukan.
                                                    </td>
                                                </tr>
                                            )
                                    }

                                </tbody>

                            </table>

                        </div>

                    </div>

                </ModalBody>

            </Modal>

        </>

    );

}