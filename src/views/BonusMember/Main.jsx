import React, { useEffect, useState } from "react";
import tanggalSaatIni from '../../utils/tanggal';
import { getBonus } from "@/utils/api";
import BonusList from "@/views/BonusMember/partials/BonusList";
import TahunAjaranDaftarMahasiswa from "@/views/DaftarMahasiswa/partials/TahunAjaranDaftarMahasiswa";



function Main({ profile, setTitle }) {
  const [bonus, setBonus] = useState([]);
  const [totalBonus, setTotalBonus] = useState('');
  const [program, setProgram] = useState(0);
  const [idTahunAjaran, setIdTahunAjaran] = useState(0);



  setTitle("Bonus")
  useEffect(() => {
    getBonus(program,idTahunAjaran).then(({ data }) => {

      setBonus(data.total);
   
    })
  }, [program, idTahunAjaran]);

  function handleProgram(event) {
    setProgram(event.target.value);
  }

  function handleIdTahunAjaran(event) {


    setIdTahunAjaran(event.target.value);
  }



  return (
  <>
    <div className="intro-y box overflow-hidden mt-5">

      {/* HEADER */}
      <div className="px-5 py-8 sm:px-8 border-b border-slate-200/60 dark:border-darkmode-400">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-primary">
              PENDAPATAN
            </h1>

            <p className="text-slate-500 text-sm mt-2">
              Ringkasan pendapatan berdasarkan tahun ajaran dan gelombang.
            </p>

            <div className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              {tanggalSaatIni}
            </div>
          </div>
        </div>
      </div>

      {/* FILTER */}
      <div className="px-5 py-5 sm:px-8 bg-slate-50/50 dark:bg-darkmode-700/30 border-b border-slate-200/60 dark:border-darkmode-400">

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

          {/* FILTER PROGRAM */}
          <div>
            <label
              htmlFor="filter-program"
              className="form-label text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
            >
              Program Pendidikan
            </label>

            <select
              id="filter-program"
              className="form-select w-full"
              value={program}
              onChange={handleProgram}
            >
              <option value="0">Semua Program (S1 / S2)</option>
              <option value="1">Program S1</option>
              <option value="2">Program S2</option>
            </select>
          </div>

          {/* FILTER TAHUN AJARAN */}
          <div>
            <label className="form-label text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Tahun Ajaran
            </label>

            <TahunAjaranDaftarMahasiswa
              handleIdTahunAjaran={handleIdTahunAjaran}
            />
          </div>

        </div>
      </div>

      {/* TABEL PENDAPATAN */}
      <div className="px-5 py-6 sm:px-8">

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-slate-800 dark:text-slate-200">
            Rincian Pendapatan
          </h2>

          <span className="text-xs text-slate-500">
           {bonus?.length ?? 0} data
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th className="bg-slate-50 dark:bg-darkmode-700 whitespace-nowrap text-center font-semibold">
                  TAHUN
                </th>

                <th className="bg-slate-50 dark:bg-darkmode-700 whitespace-nowrap font-semibold">
                  GELOMBANG
                </th>

                <th className="bg-slate-50 dark:bg-darkmode-700 whitespace-nowrap text-right font-semibold">
                  SUBTOTAL
                </th>

                <th className="bg-slate-50 dark:bg-darkmode-700 whitespace-nowrap text-center font-semibold">
                  AKSI
                </th>
              </tr>
            </thead>

            <tbody>
              {bonus.length > 0 ? (
                bonus.map((data) => (
                  <BonusList
                    key={data.id}
                    bonus={data}
                    program={program}
                    idTahunAjaran={idTahunAjaran}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-10 text-slate-500"
                  >
                    Belum ada data pendapatan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  </>
);
}

export default Main;
