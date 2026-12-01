import React, { useEffect, useState, useRef } from "react";

import {
    LoadingIcon,
    Lucide,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Notification
} from "@/base-components";

import {
    getFeePendaftaran,
    getGelombangAdmin,
    updateBonusDaftar
} from "@/utils/api";

export default function ModalUpdateBonus({
    updateBonusModal,
    setUpdateBonusModal,
    id,
    kdGel,
    namaGel,
    idItem,
    bonusDaftar,
    bonusRegistrasi,
    onAfterUpdate,
    groupGelombang
}) {

    const [bonus, setBonus] = useState([]);

    const [kodeGelombang, setKodeGelombang] = useState("");
    const [namaGelombang, setNamaGelombang] = useState("");

    const [bonusDaftarInput, setBonusDaftarInput] = useState("");
    const [bonusRegistrasiInput, setBonusRegistrasiInput] = useState("");

    const [loading, setLoading] = useState(false);

    const successNotification = useRef();

    // Jenis item
    const nama = {
        1: "Reguler",
        2: "Dual Degree Nasional",
        3: "Dual Degree HELP",
        4: "Dual Degree DNUI"
    }[idItem] || "Pasca Sarjana";


    // Ambil data gelombang
    useEffect(() => {

        const fetchGelombang = async () => {

            try {

                const response = await getGelombangAdmin();

                console.log("Response Gelombang:", response.data);

                const result = Array.isArray(response.data)
                    ? response.data
                    : Array.isArray(response.data?.data)
                        ? response.data.data
                        : [];

                setBonus(result);

            } catch (error) {

                console.error("Gagal mengambil data gelombang:", error);

                setBonus([]);

            }

        };

        fetchGelombang();

    }, []);


    // Set nilai input ketika modal dibuka atau data berubah
    useEffect(() => {

        if (updateBonusModal) {

            setKodeGelombang(kdGel ?? "");
            setNamaGelombang(namaGel ?? "");

            setBonusDaftarInput(bonusDaftar ?? "");
            setBonusRegistrasiInput(bonusRegistrasi ?? "");

        }

    }, [
        updateBonusModal,
        kdGel,
        namaGel,
        bonusDaftar,
        bonusRegistrasi
    ]);


    // Handler input
    const handleKodeGelombang = (event) => {
        setKodeGelombang(event.target.value);
    };


    const handleBonusDaftarInput = (event) => {
        setBonusDaftarInput(event.target.value);
    };


    const handleBonusRegistrasiInput = (event) => {
        setBonusRegistrasiInput(event.target.value);
    };


    // Submit update
    const onSubmitEventHandler = async (event) => {

        event.preventDefault();

        if (loading) return;

        setLoading(true);

        try {

            const response = await updateBonusDaftar(
                {
                    str_kd_gel: kodeGelombang,
                    bonus_daftar: bonusDaftarInput,
                    bonus_registrasi: bonusRegistrasiInput,
                    str_kd_group_gel: groupGelombang,
                    id_item: idItem
                },
                parseInt(id, 10)
            );

            const result = await getFeePendaftaran(10);

            if (onAfterUpdate) {
                onAfterUpdate(result.data);
            }

            console.log("Update berhasil:", response.data);

            setUpdateBonusModal(false);

            successNotification.current?.showToast();

        } catch (error) {

            console.error("Gagal update bonus:", error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Terjadi kesalahan saat mengubah data."
            );

        } finally {

            setLoading(false);

        }

    };


    return (
        <>
            <Modal
                show={updateBonusModal}
                onHidden={() => setUpdateBonusModal(false)}
            >

                <ModalHeader>
                    Update Bonus
                </ModalHeader>

                <ModalBody className="grid grid-cols-12 gap-4 gap-y-3">

                    {/* Nama Gelombang */}
                    <div className="col-span-12 sm:col-span-12">

                        <label className="form-label">
                            Nama Gelombang
                        </label>

                        <select
                            className="form-control"
                            value={kodeGelombang}
                            onChange={handleKodeGelombang}
                        >

                            <option value="">
                                Pilih Gelombang
                            </option>

                            {bonus.map((data, index) => (

                                <option
                                    key={data.str_kd_gel ?? index}
                                    value={data.str_kd_gel}
                                >
                                    {data.str_nm_gel}
                                </option>

                            ))}

                        </select>

                    </div>


                    {/* Jenis */}
                    <div className="col-span-12 sm:col-span-12">

                        <label className="form-label">
                            Jenis
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={nama}
                            readOnly
                        />

                    </div>


                    {/* Bonus Daftar */}
                    <div className="col-span-12 sm:col-span-12">

                        <label className="form-label">
                            Bonus Daftar
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Masukkan bonus daftar..."
                            value={bonusDaftarInput}
                            onChange={handleBonusDaftarInput}
                        />

                    </div>


                    {/* Bonus Registrasi */}
                    <div className="col-span-12 sm:col-span-12">

                        <label className="form-label">
                            Bonus Registrasi
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Masukkan bonus registrasi..."
                            value={bonusRegistrasiInput}
                            onChange={handleBonusRegistrasiInput}
                        />

                    </div>

                </ModalBody>


                <ModalFooter>

                    <button
                        type="button"
                        className="btn btn-outline-secondary w-20 mr-1"
                        onClick={() => setUpdateBonusModal(false)}
                        disabled={loading}
                    >
                        Cancel
                    </button>


                    <button
                        type="button"
                        className="btn btn-primary w-20"
                        onClick={onSubmitEventHandler}
                        disabled={loading}
                    >

                        {loading ? (

                            <LoadingIcon
                                icon="oval"
                                color="white"
                                className="h-3 mb-1 mt-1"
                            />

                        ) : "Ubah"}

                    </button>

                </ModalFooter>

            </Modal>


            {/* Notification */}
            <Notification
                getRef={(el) => {
                    successNotification.current = el;
                }}
                className="flex"
            >

                <Lucide
                    icon="CheckCircle"
                    className="text-success"
                />

                <div className="ml-4 mr-4">

                    <div className="font-medium">
                        Sukses Mengubah Data
                    </div>

                    <div className="text-slate-500 mt-1">
                        Data bonus berhasil diperbarui.
                    </div>

                </div>

            </Notification>

        </>
    );

}