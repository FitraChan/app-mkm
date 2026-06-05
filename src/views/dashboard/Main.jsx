import {Lucide} from "@/base-components";
import React, {useEffect, useState} from "react";
import {getAnggota, getBonusPdf, getPdfAdmin, getTotalAll} from "@/utils/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as PropTypes from "prop-types";
import GrafikAplikan from "@/views/dashboard/partials/GrafikAplikan";
import ReportMember from "@/views/dashboard/partials/ReportMember";

function ReportLineChart(props) {
    return null;
}

ReportLineChart.propTypes = {
    className: PropTypes.string,
    height: PropTypes.number
};

function Main({ setTitle }) {
    const [dataPdf, setDataPdf] = useState([]);
    const [bonusPdf, setBonusPdf] = useState([]);
    const [dataTotal, setDataTotalAll] = useState([]);
    const [dataCama, setDataCama] = useState({});
    const [totalMember, setTotalMember] = useState('');

    useEffect(() => {
        getAnggota().then(({ data }) => {
            setTotalMember(data.length)
        })
    }, [])

    useEffect(() => {
        getTotalAll().then(({ data, total }) => {

        //  console.log(data);
            setDataCama(data[0]);
            setDataTotalAll(total);
        });
    }, []);

    setTitle("Dashboard")

    useEffect(() => {
        getBonusPdf().then(({ data }) => {
            setBonusPdf(data.total);
        })
    }, [])

    useEffect(() => {
        getPdfAdmin().then(({ data }) => {
            console.log(data)
            setDataPdf(data);
        })
    }, []);

    const handlePdfDownload = () => {
        const pdf = new jsPDF();

        autoTable(pdf,{
            head: [['tahun ajaran','gelombang', 'aplikan', 'cama', 'mahasiswa']],
            body: dataPdf.map((data) => [ data.str_thn_ajaran,data.str_kd_group_gel, data.jumlah_aplikan, data.jumlah_cama, data.jml_mahasiswa]),
            tableWidth: '100%'
        });

        pdf.text("Daftar Calon Mahasiswa", 13, 10);

        pdf.save('member.pdf');
    }

    const handlePdfDownloadBonus = () => {
        const pdf = new jsPDF();

        autoTable(pdf, {
            head: [['tahun ajaran', 'Gelombang','name', 'komisi']],
            body: bonusPdf.map((data) => [data.thn_ajaran, data.gelombang,data.name,  data.bonus]),
            tableWidth: '100%'
        });

        pdf.text('Bonus Mahasiswa', 13, 10);

        pdf.save('bonus.pdf');
    }

    return (
        <>
            <div className="intro-y flex flex-col sm:flex-row items-center mt-8">
                <button
                    type="button"
                    className="btn box mr-2 flex items-center ml-auto sm:ml-0"
                    onClick={handlePdfDownload}
                >
                    <Lucide icon="Printer" className="w-4 h-4 mr-2" /> Laporan
                </button>
                <button
                    type="button"
                    className="btn box mr-2 flex items-center ml-auto sm:ml-0"
                    onClick={handlePdfDownloadBonus}
                >
                    <Lucide icon="Printer" className="w-4 h-4 mr-2" /> Bonus
                </button>
            </div>

            <ReportMember
                jumlahAplikan={dataCama.jumlah_aplikan}
                jumlahCama={dataCama.jumlah_cama}
                jumlahMahasiswa={dataCama.jml_mahasiswa}
                totalBonus={dataTotal}
            />
            <GrafikAplikan
                total={totalMember}
                dataGelombang={dataPdf}
            />
        </>
    );
}

export default Main;
