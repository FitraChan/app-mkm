import React, { useEffect, useState } from "react";
import tanggalSaatIni from '../../utils/tanggal';
import { getBonus } from "@/utils/api";
import BonusList from "@/views/BonusMember/partials/BonusList";


function Main({ profile, setTitle }) {
  const [bonus, setBonus] = useState([]);
  const [totalBonus, setTotalBonus] = useState('');
  const [program, setProgram] = useState(0);


  setTitle("Bonus")
  useEffect(() => {
    getBonus(program).then(({ data }) => {

        console.log(data);
        

      setBonus(data.total);
      //setTotalBonus(data.total);
    })
  }, [program]);

  function handleProgram(event) {
    setProgram(event.target.value);
  }



  return (
    <>

      <div className="intro-y box overflow-hidden mt-5">
        <div className="border-b border-slate-200/60 dark:border-darkmode-400 text-center sm:text-left">
          <div className="px-5 py-10 sm:px-20 sm:py-20">
            <div className="text-primary font-semibold text-3xl">PENDAPATAN</div>
            <div className="mt-1">{tanggalSaatIni}</div>

          </div>
        </div>
        <div className="intro-y box p-5 mt-5">
          <div className="flex flex-col sm:flex-row sm:items-end xl:items-start">
            <div id="tabulator-html-filter-form" className="xl:flex sm:mr-auto"></div>
            <div className="sm:flex items-center sm:mr-4 mt-2 xl:mt-0">

              <select className="w-30 form-select mt-3 sm:mt-0 ml-2" onChange={handleProgram}>
                <option value="0">Program S1 / S2</option>
                <option value="1">Program S1</option>
                <option value="2">Program S2</option>
              </select>

            </div>
          </div>
        </div>

        <div className="px-25 sm:px-16 py-10 sm:py-30">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th className="border-b-2 dark:border-darkmode-400 lg:text-center whitespace-nowrap">
                    TAHUN
                  </th>
                  <th className="border-b-2 dark:border-darkmode-400 lg:text-center whitespace-nowrap">
                    GELOMBANG
                  </th>
                  <th className="border-b-2 dark:border-darkmode-400 lg:text-center whitespace-nowrap">
                    SUBTOTAL
                  </th>
                  <th className="border-b-2 dark:border-darkmode-400 lg:text-center whitespace-nowrap">
                    AKSI
                  </th>
                </tr>
              </thead>
              <tbody>
                {
                  bonus.map((data) => (
                    <BonusList bonus={data} program={program}/>
                  ))
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default Main;
