import Button from "@/views/DetailMemberHasilRekrut/partials/Button";
import ProfileMember from "@/views/DetailMemberHasilRekrut/partials/ProfileMember/ProfileMember";
import ListHasilRekrut from "@/views/DetailMemberHasilRekrut/partials/HasilRekrut/ListHasilRekrut";
import {useParams, useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {getMemberAdminDetail} from "@/utils/api";

function Main() {
  const { id,nama,program,idTahun } = useParams();
  const [daftarMbm, setDaftarMbm] = useState([]);
  const [detailMember, setDetailMember] = useState('');
  const [rekrut, setRekrut] = useState('');
  const [bonus, setBonus] = useState();
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(() => {
      return searchParams.get('keyword') || '';
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [limit, setLimit ] = useState(5);
  const [itemsPerPage] = useState(5);

  const startIndex = (currentPage - 1) * limit;
  const endIndex = startIndex + limit;

  useEffect(() => {
      getMemberAdminDetail(id,program,idTahun).then(({ data, profile, bonus, rekrut }) => {   
        
        console.log('bonus',bonus);
        
          setDaftarMbm(data);
          setDetailMember(profile);
          setRekrut(rekrut);
          setBonus(bonus.total);
          setTotalItems(data.length);
      })
  }, []);

  const filteredDaftarMbm = daftarMbm.filter((daftarMember) => {

    const nama = (
        daftarMember.str_nm_aplikan ??
        daftarMember.str_nama ??
        daftarMember.str_nm_mhs ??
        daftarMember.str_nm_cm ??
        ''
    ).toString();

  

    return nama.toLowerCase().includes(
        (keyword ?? '').toLowerCase()
    );

});

  const currentItems = keyword ? filteredDaftarMbm.slice(0, endIndex) :  filteredDaftarMbm.slice(startIndex, endIndex);


  async function onKeywordChangeHandler(keyword) {
      setKeyword(keyword);
      setSearchParams({ keyword });
  }


  const paginate = pageNumber => {
   if (pageNumber >= 1 && pageNumber <= Math.ceil(filteredDaftarMbm.length / itemsPerPage)) {
     setCurrentPage(pageNumber);
   }
 };




  return (
    <>
      <Button nama = {nama} />
      <div className="intro-y grid grid-cols-11 gap-5 mt-5">
        <ProfileMember profile={detailMember} bonus={bonus}
        rekrut = {rekrut}
         />
        <ListHasilRekrut
            daftarMember={currentItems}
            keyword={keyword}
            keywordChange={onKeywordChangeHandler}
            currentPage={currentPage}
            total={filteredDaftarMbm.length}
            limit={limit}
            paginate={paginate}
            program={program}
          />
      </div>

    </>
  );
}

export default Main;
