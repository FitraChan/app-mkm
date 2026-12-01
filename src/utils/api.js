import axios from "axios";
//import Cookies from 'universal-cookie';
//import Cookies from 'js-cookie';

const BASE_URL = 'https://pembayaran.stikom-bali.ac.id/api/api';
//const BASE_URL = 'http://localhost/api_2026_mgm/api';
//const IMAGE_URL = 'http://127.0.0.1:8000/api/storage';

//const cookies = new Cookies();

function getAccessToken() {
    return localStorage.getItem('accessToken')
}

function putAccessToken(accessToken) {
    return localStorage.setItem('accessToken', accessToken);
}

// async function fetchWithToken(url, options = {}) {
//     return fetch(url, {
//         ...options,
//         headers: {
//             ...options.headers,
//             Authorization: `Bearer ${getAccessToken()}`,
//             referrerPolicy: "unsafe_url"
//         }
//     });
// }
async function fetchWithToken(url, options = {}) {

    const response = await fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            'Accept': 'application/json',
            'Authorization': `Bearer ${getAccessToken()}`,
        },
        referrerPolicy: "unsafe-url"
    });

    if (response.status === 401) {

        localStorage.removeItem('accessToken');
        // localStorage.removeItem('user');

        //  window.location.href = '/login';

        throw new Error('Session expired. Silakan login kembali.');
    }

    return response;
}

async function getUserLogged() {
    const response = await fetchWithToken(`${BASE_URL}/profile`);
    const responseJson = await response.json();
    return { data: responseJson };
}


async function login({ email, password }) {
    try {
        const response = await axios.post(`${BASE_URL}/login`, {
            email,
            password
        });

        return {
            token: response.data.access_token,
            message: response.data.message
        };

    } catch (error) {
        // Kalau server kirim response (401, 422, dll)
        if (error.response) {
            throw new Error(
                error.response.data.message || "Login gagal"
            );
        }
        // Kalau network error
        throw new Error("Tidak dapat terhubung ke server");
    }
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

async function register(payload) {
    const response = await fetch(`${BASE_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    const responseJson = await response.json();

    if (responseJson.error === true) {
        const message = JSON.stringify(responseJson.message);
        throw new Error(message);
    }

    return { response: false, status: 'sukses register' };
}

async function forgotPassword(payload) {
    const response = await fetch(`${BASE_URL}/forgot-password`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    const responseJson = await response.json();

    if (responseJson.error === true) {
        const message = JSON.stringify(responseJson.message);
        throw new Error(message);
    }

    return { response: responseJson, status: 'sukses register' };
}


async function resetPassword(payload) {
    const response = await fetch(`${BASE_URL}/resetPassword`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    const responseJson = await response.json();

    //console.log(responseJson);

    if (responseJson.error === true) {
        const message = JSON.stringify(responseJson.message);
        throw new Error(message);
    }

    return { response: responseJson, status: 'sukses register' };
}

//profile


async function putProfile(payload) {


    const response = await fetchWithToken(`${BASE_URL}/updateProfile`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    });

    const responseJson = await response.json();

    return { message: responseJson.message };
}

async function getCama(thn_ajaran = 0, jurusan = 0, gelombang = 0, program = 0) {
    try {
        const response = await fetchWithToken(`${BASE_URL}/cama/${thn_ajaran}/${jurusan}/${gelombang}/${program}`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const responseJson = await response.json();

        return { data: responseJson };

    } catch (error) {
        console.error('Error getCama:', error);

        return {
            data: [],
            error: error.message
        };
    }
}

async function getBonus(program, idTahunAjaran) {
    const response = await fetchWithToken(`${BASE_URL}/bonusMember/${program}/${idTahunAjaran}`);
    const responseJson = await response.json();

    return { data: responseJson };
}


async function getAnggota() {
    const response = await fetchWithToken(`${BASE_URL}/getMember`);
    const responseJson = await response.json();
    return { data: responseJson };
}

async function getAdmin() {
    const response = await fetchWithToken(`${BASE_URL}/getAdmin`);
    const responseJson = await response.json();
    return { data: responseJson };
}

async function getHasilRekrut(program, idTahunAjaran) {
    const response = await fetchWithToken(`${BASE_URL}/hasilRekrut/${program}/${idTahunAjaran}`);
    const responseJson = await response.json();
    return { data: responseJson };
}


async function getDownload() {
    // const response = await fetchWithToken(`${BASE_URL}/downloadFile`);
    // const responseJson = await response;
    // return { data: responseJson };
    const response = await fetchWithToken(`${BASE_URL}/downloadFile`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/pdf',
        },
        //body: JSON.stringify({"id_level": 99})
    });

    const responseJson = await response;
    //console.log(response.status);
    return { data: responseJson };
}

async function updateMemberToAdmin(id) {
    const response = await fetchWithToken(`${BASE_URL}/updateStatus/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ "id_level": 99 })
    });

    const responseJson = await response.json();
    return { data: responseJson.message };
}

async function getPengumuman() {
    const response = await fetchWithToken(`${BASE_URL}/pengumuman`);
    const responseJson = await response.json();

    return { data: responseJson.data };
}

async function getFeePendaftaran() {
    const response = await fetchWithToken(`${BASE_URL}/getFeeDaftar`);
    const responseJson = await response.json();
    return { data: responseJson };
}

async function getGelombangAdmin() {
    const response = await fetchWithToken(`${BASE_URL}/getGelombang`);
    const responseJson = await response.json();

    return { data: responseJson };
}

async function getDetailBonus(gelombang, program, idTahunAjaran) {
    const response = await fetchWithToken(`${BASE_URL}/detail_bonus/${gelombang}/${program}/${idTahunAjaran}`);
    const responseJson = await response.json();

    return { data: responseJson };
}

async function getPendapatan() {
    const response = await fetchWithToken(`${BASE_URL}/komisi_today`);

    const responseJson = await response.json();
    //console.log(responseJson);


    return { data: responseJson };
}

async function getFeeGelombang() {
    const response = await fetchWithToken(`${BASE_URL}/getFeeGelombang`);
    const responseJson = await response.json();

    return { data: responseJson };
}


async function putFotoProfile(formData) {
    const response = await fetchWithToken(`${BASE_URL}/profile/foto`, {
        method: 'POST',
        body: formData
    });

    const responseJson = await response.json();

    return { data: responseJson.message };
}

async function updatePasswordAdmin(payload) {
    const response = await fetchWithToken(`${BASE_URL}/profile/password`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    });

    const responseJson = await response.json();

    return { message: responseJson.message, status: responseJson.data };
}

async function updatePasswordLewatAdmin(payload) {
    const response = await fetchWithToken(`${BASE_URL}/updatePasswordAdmin`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    });

    const responseJson = await response.json();

    return { message: responseJson.message, status: responseJson.data };
}

// tahun ajaran
async function getTahunAjaran() {
    const response = await fetch(`${BASE_URL}/tahun`);
    const responseJson = await response.json();

    //  console.log(responseJson);
    return responseJson;
}

async function getGelombang() {
    const response = await fetchWithToken(`${BASE_URL}/getGelombang/100`);
    const responseJson = await response.json();
    return responseJson;
}


async function updateBonusDaftar(payload, id) {
    const response = await fetchWithToken(`${BASE_URL}/update_bonus_pendaftaran`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    });



    const responseJson = await response.json();

    return responseJson.message;



    // if (responseJson.meta.status === "error") {
    //     return responseJson.meta.message;
    // }
    //
    // return responseJson.meta.message;
}

async function postGelombang(payload) {
    const response = await fetchWithToken(`${BASE_URL}/gelombang`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    });

    const responseJson = await response.json();

    if (responseJson.meta.status === "error") {
        return responseJson.meta.message;
    }

    return responseJson.meta.message;
}

async function updateGelombang(payload, id) {
    const response = await fetchWithToken(`${BASE_URL}/gelombang/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    });

    const responseJson = await response.json();

    if (responseJson.meta.status === "error") {
        return responseJson.meta.message;
    }

    return responseJson.meta.message;
}

async function updateBonusGelombang(payload, id) {
    const response = await fetchWithToken(`${BASE_URL}/update_bonus_pendaftaran/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });
    const responseJson = await response.json();



    return responseJson.message;
}

async function getMemberAdminDetail(id, program, idTahun) {
    const response = await fetchWithToken(`${BASE_URL}/getMemberAdmin/${id}/${program}/${idTahun}`)
    const responseJson = await response.json();

    //console.log(responseJson);
    return { data: responseJson.data, profile: responseJson.us, bonus: responseJson.bonus, rekrut: responseJson.rekrut };
}

async function deleteBonusDaftar(id) {
    const response = await fetchWithToken(`${BASE_URL}/delete_daftar/${id}`, {
        method: 'put',
        headers: {
            'Content-Type': 'application/json',
        }
    });

    const responseJson = await response.json();

    // if(responseJson.meta.status === "error") {
    //     alert(responseJson.meta.message);
    // }

    return responseJson.message;
}


async function deleteMbcMember(id) {
    const response = await fetchWithToken(`${BASE_URL}/delete_member/${id}`, {
        method: 'get',
        headers: {
            'Content-Type': 'application/json',
        }
    });

    const responseJson = await response.json();

    // if(responseJson.meta.status === "error") {
    //     alert(responseJson.meta.message);
    // }

    return responseJson.message;
}


async function deleteMbcAdmin(id) {
    const response = await fetchWithToken(`${BASE_URL}/delete_member/${id}`, {
        method: 'put',
        headers: {
            'Content-Type': 'application/json',
        }
    });

    const responseJson = await response.json();

    // if(responseJson.meta.status === "error") {
    //     alert(responseJson.meta.message);
    // }

    return responseJson.message;
}

// jurusan

async function getJurusan(limit = 100) {
    const response = await fetchWithToken(`${BASE_URL}/prodi/${limit}`);
    const responseJson = await response.json();

    //  console.log(responseJson);
    return { data: responseJson };
}



async function getDaftarMahasiswa(thn_ajaran = '', jurusan = '') {
    const response = await fetchWithToken(`${BASE_URL}/siswa?thn_ajaran=${thn_ajaran}&jurusan=${jurusan}`);
    const responseJson = await response.json();


    return { data: responseJson.data };
}

async function getDaftarCama(thn_ajaran = '', jurusan = '') {
    const response = await fetchWithToken(`${BASE_URL}/cama?thn_ajaran=${thn_ajaran}&jurusan=${jurusan}`);
    const responseJson = await response.json();


    return { data: responseJson.data };
}

async function getDaftarMember(thn_ajaran = '', jurusan = '') {
    const response = await fetchWithToken(`${BASE_URL}/siswa?thn_ajaran=${thn_ajaran}&jurusan=${jurusan}`);
    const responseJson = await response.json();
    return { data: responseJson.data };
}



async function postPengumuman(payload) {
    const response = await fetchWithToken(`${BASE_URL}/pengumuman`, {
        method: 'POST',
        body: payload
    });

    const responseJson = await response.json();

    if (responseJson.error === false) {
        return { message: responseJson.message, error: true };
    }

    return { message: responseJson.message, error: false };
}

async function updatePengumuman(payload, id) {
    const response = await fetchWithToken(`${BASE_URL}/pengumuman/${id}`, {
        method: 'POST',
        body: payload
    });

    const responseJson = await response.json();

    if (responseJson.error === true) {
        return { message: responseJson.message, error: true };
    }

    return { message: responseJson.message, error: false };
}

async function deletePengumumanApi(id) {
    const response = await fetchWithToken(`${BASE_URL}/pengumuman/${id}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const responseJson = await response.json();

    return { message: responseJson.message, error: responseJson.error };
}

async function detailPengumuman(id) {
    const response = await fetchWithToken(`${BASE_URL}/pengumuman/${id}`);
    return await response.json();
}

async function getPdf(program) {
    const response = await fetchWithToken(`${BASE_URL}/camaPdf/${program}`);
    const responseJson = await response.json();

    return { data: responseJson };
}

async function getCamaNow() {
    const response = await fetchWithToken(`${BASE_URL}/camaNow`);
    const responseJson = await response.json();

    return { data: responseJson };
}

async function getPdfAdmin() {
    const response = await fetchWithToken(`${BASE_URL}/camaPdfAdmin`);
    const responseJson = await response.json();

    return { data: responseJson };
}

async function getBonusPdf() {
    const response = await fetchWithToken(`${BASE_URL}/bonusPdf`);
    const responseJson = await response.json();

    return { data: responseJson };
}

async function getTopMember() {
    const response = await fetchWithToken(`${BASE_URL}/topMember`);
    const responseJson = await response.json();

    return { data: responseJson };
}

async function getTotalAll() {
    const response = await fetchWithToken(`${BASE_URL}/totalAll`);
    const responseJson = await response.json();

    return { data: responseJson.data2, total: responseJson.total };
}

async function getBonusPdfDetail(program, idTahunAjaran) {
    const response = await fetchWithToken(`${BASE_URL}/detail_bonus_pdf/${program}/${idTahunAjaran}`);
    const responseJson = await response.json();

    return { data: responseJson.total };
}

async function getAplikan() {
    const response = await fetchWithToken(`${BASE_URL}/dapatAplikan`);
    const responseJson = await response.json();

    return { data: responseJson };
}

export {
    getAccessToken,
    putAccessToken,
    login,
    register,
    getUserLogged,
    putProfile,
    putFotoProfile,
    updatePasswordAdmin,
    getTahunAjaran,
    getGelombang,
    postGelombang,
    updateGelombang,
    deleteBonusDaftar,
    getJurusan,
    getPendapatan,
    getDaftarMahasiswa,
    getCama,
    getAnggota,
    getFeePendaftaran,
    updateBonusDaftar,
    getDetailBonus,
    getBonus,
    updateBonusGelombang,
    getGelombangAdmin,
    getFeeGelombang,
    getMemberAdminDetail,
    getPengumuman,
    postPengumuman,
    updatePengumuman,
    detailPengumuman,
    deletePengumumanApi,
    updateMemberToAdmin,
    getPdf,
    getPdfAdmin,
    getBonusPdf,
    getTopMember,
    getTotalAll,
    getBonusPdfDetail,
    deleteMbcMember,
    getDaftarCama,
    getCamaNow,
    getAplikan,
    getDownload,
    getHasilRekrut,
    forgotPassword,
    resetPassword,
    deleteMbcAdmin,
    getAdmin,
    updatePasswordLewatAdmin,
};
