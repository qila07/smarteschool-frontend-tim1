import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaPen, FaPlus, FaTrashAlt } from "react-icons/fa";
import swal from "sweetalert";
import { ssURL } from "../../../client/clientAxios";
import {
  getInformasiSekolah,
  updateInformasiSekolah,
} from "../../../client/InformasiSekolahClient";
import { deletePost, getPost } from "../../../client/PostClient";
import Layout from "../../../components/Layout/Layout";
import AnimatePage from "../../../components/Shared/AnimatePage/AnimatePage";
import MyJoyride from "../../../components/Shared/MyJoyride/MyJoyride";
import PostinganSkeleton from "../../../components/Shared/Skeleton/PostinganSkeleton";
import Tabs from "../../../components/Shared/Tabs/Tabs";
import UploadBanner from "../../../components/Shared/UploadBanner/UploadBanner";
import useUser from "../../../hooks/useUser";
import styles from "../../../styles/LostAndFound.module.scss";
import Image from "next/image";

const index = () => {
  const { user } = useUser();

  const [showModal, setShowModal] = useState(false);

  const allKategori = [
    "Aksesoris", "Pakaian", "Elektronik", "Alat Tulis", "Dokumen", "Perhiasan",
    "Makanan", "Kunci", "Dompet", "Kacamata", "Tas", "Sepatu", "HP", "Buku"
  ];

  const kategoriMenu = [
    {
      url: "#",
      nama: "Aksesoris",
      icon: "/img/icon-aksesoris.png",
    },
    {
      url: "#",
      nama: "Pakaian",
      icon: "/img/icon-pakaian.png",
    },
  ];

  const dataDummy = [
    {
      status: "Dicari",
      color: "#FFD600",
      title: "Jaket Hitam",
      lokasi: "Kantin",
      tanggal: "07/08/2025",
    },
    {
      status: "Selesai",
      color: "#00E676",
      title: "Laptop Asus",
      lokasi: "Lab Komputer",
      tanggal: "05/08/2025",
    },
    {
      status: "Ditemukan",
      color: "#2979FF",
      title: "Topi Hitam",
      lokasi: "Lapangan",
      tanggal: "03/08/2025",
    },
  ];

  return (
    <Layout>
      <AnimatePage>
        <div className="row">
          {/* Sidebar kategori */}
          <div className="col-md-3 mb-4">
            <div className="card card-ss p-3 mt-3">
              <h5 className="fw-extrabold color-dark mb-3">Kategori</h5>
              {/* <ul className="list-unstyled mt-3">
                {kategoriMenu.map((menu, index) => (
                  <li key={index} className="mb-2">
                    <a
                      href={menu.url}
                      className="sidebarKategoriLink text-decoration-none color-dark"
                    >
                      <img
                        src={menu.icon}
                        alt={menu.nama}
                        className="me-3"
                        width={24}
                        height={24}
                      />
                      <span className="fw-semibold">{menu.nama}</span>
                    </a>
                  </li>
                ))}
              </ul> */}
              <ul className="list-unstyled mt-3">
                {kategoriMenu.map((menu, index) => (
                  <li key={index} className="mb-2">
                    <a
                      href={menu.url}
                      className="sidebarKategoriLink text-decoration-none color-dark"
                    >
                      <img
                        src={menu.icon}
                        alt={menu.nama}
                        className="me-3"
                        width={24}
                        height={24}
                      />
                      <span className="fw-semibold">{menu.nama}</span>
                    </a>
                  </li>
                ))}

                {/* Tombol Lainnya */}
                <li className="mt-2">
                  <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-ss btn-primary btn-primary-ss bg-gradient-primary rounded-pill fw-bold fs-14-ss shadow-primary-ss w-100"
                  >
                    + Lainnya
                  </button>
                </li>
              </ul>

            </div>
          </div>

          {/* Konten utama Lost & Found */}
          <div className="col-md-9">
            <div className={styles.lostFoundContainer}>
              <div className={styles.header}>
                <div>
                  <h4 className="fw-extrabold color-dark title-border mb-md-0 mb-4">
                    Lost And Found
                  </h4>
                </div>
                <Link href="/smartschool/lost-found/tambah">
                  <a className="btn btn-ss btn-primary btn-primary-ss bg-gradient-primary rounded-pill fw-bold fs-14-ss shadow-primary-ss">
                    + Tambah Postingan
                  </a>
                </Link>
              </div>

              <div className={styles.cardWrapper}>
                {dataDummy.map((item, i) => (
                  <div className={styles.card} key={i}>
                    <Image
                      src="/img/avatar-lost.png"
                      alt="avatar"
                      width={300}
                      height={200}
                      className={styles.cardImage}
                    />
                    <div className={styles.cardBody}>
                      <div className={styles.status}>
                        <span
                          className={styles.bullet}
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.status}</span>
                      </div>
                      <p className={styles.judul}>{item.title}</p>
                      <p className={styles.info}>Lokasi: {item.lokasi}</p>
                      <p className={styles.info}>Waktu: {item.tanggal}</p>
                      <Link href={`/smartschool/lost-found/detail`}>
                        <a className={styles.detail}>Lihat Selengkapnya &gt;</a>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {showModal && (
            <div className={styles.modalOverlay} onClick={() => setShowModal(false)}>
              <div
                className={styles.modalContent}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">Pilih Kategori</h5>
                  <button
                    onClick={() => setShowModal(false)}
                    className="btn btn-sm btn-danger rounded-pill"
                  >
                    Tutup
                  </button>
                </div>

                <div className={styles.gridKategori}>
                  {allKategori.map((item, idx) => (
                    <div key={idx} className={styles.kategoriItem}>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}


        </div>
      </AnimatePage>
    </Layout>
    
  );
};

export default index;
