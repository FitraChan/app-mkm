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

import { getGelombangAdmin } from "@/utils/api";

export default function TambahGelombangAdmin({
    onAfterAdd,
    addModal,
    setAddModal
}) {
    const [gelombang, setGelombang] = useState([]);
    const [kodeGelombang, setKodeGelombang] = useState("");
    const [feeReguler, setFeeReguler] = useState("");
    const [feeIntern, setFeeIntern] = useState("");

    const [loading, setLoading] = useState(false);

    const successNotification = useRef();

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

                setGelombang(result);

            } catch (error) {
                console.error("Gagal mengambil gelombang:", error);
                setGelombang([]);
            }
        };

        fetchGelombang();
    }, []);

    // Reset form saat modal dibuka
    useEffect(() => {
        if (addModal) {
            setKodeGelombang("");
            setFeeReguler("");
            setFeeIntern("");
        }
    }, [addModal]);

    // Handler input
    const handleKodeGelombang = (event) => {
        setKodeGelombang(event.target.value);
    };

    const handleFeeReguler = (event) => {
        setFeeReguler(event.target.value);
    };

    const handleFeeIntern = (event) => {
        setFeeIntern(event.target.value);
    };

    // Simpan data
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loading) return;

        if (!kodeGelombang) {
            alert("Silakan pilih gelombang.");
            return;
        }

        if (feeReguler === "" || feeIntern === "") {
            alert("Fee reguler dan fee intern wajib diisi.");
            return;
        }

        setLoading(true);

        try {
            const payload = {
                str_kd_gel: kodeGelombang,
                fee_reguler: Number(feeReguler),
                fee_intern: Number(feeIntern)
            };

            console.log("Data yang akan disimpan:", payload);

            /*
             * Tambahkan fungsi API penyimpanan di sini.
             * Contoh:
             * await addGelombangAdmin(payload);
             */

            if (onAfterAdd) {
                onAfterAdd();
            }

            setAddModal(false);

            successNotification.current?.showToast();

        } catch (error) {
            console.error("Gagal menyimpan data:", error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Terjadi kesalahan saat menyimpan data."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Modal
                show={addModal}
                onHidden={() => setAddModal(false)}
            >
                <ModalHeader>
                    <h2 className="font-medium text-base mr-auto">
                        Add Gelombang
                    </h2>
                </ModalHeader>

                <ModalBody className="grid grid-cols-12 gap-4 gap-y-3">

                    {/* Gelombang */}
                    <div className="col-span-12 sm:col-span-12">
                        <label className="form-label">
                            Gelombang
                        </label>

                        <select
                            className="form-select mt-2"
                            value={kodeGelombang}
                            onChange={handleKodeGelombang}
                        >
                            <option value="">
                                Pilih Gelombang
                            </option>

                            {gelombang.map((data, index) => (
                                <option
                                    key={data.str_kd_gel ?? index}
                                    value={data.str_kd_gel}
                                >
                                    {data.str_nm_gel}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Fee Reguler */}
                    <div className="col-span-12 sm:col-span-12">
                        <label className="form-label">
                            Fee Reguler
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Masukkan fee reguler..."
                            value={feeReguler}
                            onChange={handleFeeReguler}
                        />
                    </div>

                    {/* Fee Intern */}
                    <div className="col-span-12 sm:col-span-12">
                        <label className="form-label">
                            Fee Intern
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            placeholder="Masukkan fee intern..."
                            value={feeIntern}
                            onChange={handleFeeIntern}
                        />
                    </div>

                </ModalBody>

                <ModalFooter>
                    <button
                        type="button"
                        className="btn btn-outline-secondary w-20 mr-1"
                        onClick={() => setAddModal(false)}
                        disabled={loading}
                    >
                        Batal
                    </button>

                    <button
                        type="button"
                        className="btn btn-primary w-20"
                        onClick={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? (
                            <LoadingIcon
                                icon="oval"
                                color="white"
                                className="h-3 mb-1 mt-1"
                            />
                        ) : "Simpan"}
                    </button>
                </ModalFooter>
            </Modal>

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
                        Sukses Menambah Data
                    </div>

                    <div className="text-slate-500 mt-1">
                        Data berhasil disimpan.
                    </div>
                </div>
            </Notification>
        </>
    );
}