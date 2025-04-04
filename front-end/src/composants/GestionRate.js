import React, { useState, useEffect } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import SuccessMessage from "./SuccessMessage";
import ConfirmationPopup from "./ConfirmationPopup";
import "../styles/GestionRate.css";
import 'jspdf-autotable';
import {Link} from "react-router-dom";

function GestionRate() {
    const [data, setData] = useState([]);
    const [formData, setFormData] = useState({
        id: "",
        R_17ms: "",
        R_25ms: "",
        R_42ms: "",
        R_65ms: "",
        R_100ms: "",
        ligne_de_tir: "",
        A_E_I: "",
        observation: "",
        created_at: "", // Assurez-vous que ce champ est inclus dans le formulaire
    });
    const [successMessage, setSuccessMessage] = useState("");
    const [isUpdatePopupOpen, setIsUpdatePopupOpen] = useState(false);
    const [isDeletePopupOpen, setIsDeletePopupOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await axios.get("http://127.0.0.1:8000/api/rate");
            setData(response.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleUpdateConfirm = async () => {
        setIsUpdatePopupOpen(false);
        handleUpdate();
    };

    const handleUpdateConfirmation = () => {
        setIsUpdatePopupOpen(true);
    };

    const handleDeleteConfirm = async () => {
        setIsDeletePopupOpen(false);
        handleDelete(selectedId);
    };

    const handleDeleteConfirmation = (id) => {
        setSelectedId(id);
        setIsDeletePopupOpen(true);
    };

    const handleUpdate = async () => {
        try {
            await axios.put(`http://127.0.0.1:8000/api/rate/${formData.id}`, formData);
            setSuccessMessage("Données modifiées avec succès !");
            setTimeout(() => {
                setSuccessMessage("");
            }, 2000);
            fetchData(); // Refresh the data
            resetForm();
        } catch (error) {
            console.error("Error updating data:", error);
        }
    };

    const handleEdit = (item) => {
        setFormData(item);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://127.0.0.1:8000/api/rate/${id}`);
            setSuccessMessage("Données supprimées avec succès !");
            fetchData();
        } catch (error) {
            console.error("Error deleting data:", error);
        }
    };

    const resetForm = () => {
        setFormData({
            id: "",
            R_17ms: "",
            R_25ms: "",
            R_42ms: "",
            R_65ms: "",
            R_100ms: "",
            ligne_de_tir: "",
            A_E_I: "",
            observation: "",
            created_at: "",
        });
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Mois de 01 à 12
        const day = String(date.getDate()).padStart(2, '0'); // Jour de 01 à 31
        const hours = String(date.getHours()).padStart(2, '0'); // Heure en format 24h
        const minutes = String(date.getMinutes()).padStart(2, '0'); // Minutes

        return `${year}/${month}/${day} at ${hours}:${minutes}`;
    };

    const formatDate1 = (dateString) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Mois de 01 à 12
        const day = String(date.getDate()).padStart(2, '0'); // Jour de 01 à 31
        const hours = String(date.getHours()).padStart(2, '0'); // Heure en format 24h
        const minutes = String(date.getMinutes()).padStart(2, '0'); // Minutes

        return `${year}/${month}/${day}`;
    };



    const generatePDF = (item) => {
        const doc = new jsPDF('l', 'mm', 'a4');
        doc.setFont("Calibri");

        // Ajouter les logos
        const logoHeight = 20;
        const logoY = 10;
        const logoLeft = require('../images/ocpDePdf.jpg');
        const logoRight = require('../images/cadex.jpg');

        doc.addImage(logoLeft, "JPG", 25, logoY, 15, logoHeight); // Ajouter le logo gauche
        doc.addImage(logoRight, "JPG", doc.internal.pageSize.width - 50, logoY, 30, logoHeight); // Ajouter le logo droit

        // Ajouter du texte sous le logo gauche avec marge
        const textLeftMargin = 5; // Marge à gauche du texte
        const textUnderLogoY = logoY + logoHeight + 5; // Déplacer le texte en dessous du logo
        doc.setFontSize(10);
        doc.text("Drection Exécutive Opérations industrielles ", textLeftMargin, textUnderLogoY);
        doc.text("Site Industrielles de Gntour", 15, 41);
        doc.setFontSize(15);

        // Obtenez la date et l'heure actuelles
        const currentDate = new Date();
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Mois de 01 à 12
        const day = String(currentDate.getDate()).padStart(2, '0'); // Jour de 01 à 31
        const hours = String(currentDate.getHours()).padStart(2, '0'); // Heure en format 24h
        const minutes = String(currentDate.getMinutes()).padStart(2, '0'); // Minutes
        const formattedDate = `${year}/${month}/${day} à ${hours}:${minutes}`;

        const currentDateX = doc.internal.pageSize.width / 2;
        const currentDateY = logoY + logoHeight + 30;

        doc.text("Ben guérir, le " + formattedDate, currentDateX, currentDateY, { align: 'center' });


        // Ajouter les paragraphes au-dessus du tableau
        const paragraphMargin = 15; // Marge entre les paragraphes
        const paragraphX = 19; // Marge à gauche
        const paragraphY = currentDateY + 30; // Déplacer les paragraphes en dessous de la date
        const paragraph1 = "Objet : Commande et des artifices de tir.";
        const paragraph2 = "Bonjour vous trouvez dans ce tableau le commande de ben guérir d'explosif et artifices de tir.";
        const paragraph3 = "Au responsable CADEX";
        doc.text(paragraph3, paragraphX + 180, paragraphY - 15);
        doc.text(paragraph1, paragraphX, paragraphY);
        doc.text(paragraph2, paragraphX, paragraphY + paragraphMargin);

        // Ajouter le tableau
        const tableData = [
            ["Date de Création", "R 17ms", "R 25ms", "R 42ms", "R 65ms", "R 100ms", "Ligne de tir", "A-E-I", "Observation"],
            [
                formatDate1(item.created_at),
                item.R_17ms,
                item.R_25ms,
                item.R_42ms,
                item.R_65ms,
                item.R_100ms,
                item.ligne_de_tir,
                item.A_E_I,
                item.observation
            ]
        ];

        const tableY = paragraphY + 30; // Déplacer le tableau vers le bas après les paragraphes
        doc.autoTable({
            startY: tableY,
            head: [tableData[0]], // En-tête du tableau
            body: [tableData[1]],
            theme: 'grid',
            styles: {
                fontSize: 10,
                fontStyle: 'normal',
                textColor: [0, 0, 0],
                cellPadding: 2,
                valign: 'middle',
                halign: 'center' // Centrer le texte horizontalement
            },
            headerStyles: {
                fillColor: [200, 200, 200], // Couleur de fond de l'en-tête du tableau
                textColor: [0, 0, 0], // Couleur du texte de l'en-tête du tableau
                fontStyle: 'bold' // Texte en gras pour l'en-tête du tableau
            }
        });

        // Ajouter du texte sous le tableau
        const textUnderTableMargin = 30; // Marge entre le tableau et le texte
        const textUnderTableY = doc.autoTable.previous.finalY + textUnderTableMargin; // Déplacer le texte sous le tableau
        doc.text("SUPERVISEUR OCP", paragraphX, textUnderTableY);
        doc.text("Chef de Projet Demandeur", doc.internal.pageSize.width / 2, textUnderTableY);

        doc.save(`information_raté${item.id}.pdf`);
    };





    return (
        <div className="containerGestion">
            <h1 style={{ color: "white", marginBottom: "30px" }}>Gestion de Rate</h1>
            {successMessage && <SuccessMessage>{successMessage}</SuccessMessage>}
            <br />
            <div className="formRow" style={{ marginLeft: "130px", marginRight: "130px" }}>
                <div className="formGroup">
                    <label>R 17ms:</label>
                    <input
                        type="number"
                        name="R_17ms"
                        value={formData.R_17ms}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 25ms:</label>
                    <input
                        type="number"
                        name="R_25ms"
                        value={formData.R_25ms}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 42ms:</label>
                    <input
                        type="number"
                        name="R_42ms"
                        value={formData.R_42ms}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 65ms:</label>
                    <input
                        type="number"
                        name="R_65ms"
                        value={formData.R_65ms}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 100ms:</label>
                    <input
                        type="number"
                        name="R_100ms"
                        value={formData.R_100ms}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>Ligne de tir:</label>
                    <input
                        type="number"
                        name="ligne_de_tir"
                        value={formData.ligne_de_tir}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>A-E-I:</label>
                    <input
                        type="number"
                        name="A_E_I"
                        value={formData.A_E_I}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>Observation:</label>
                    <textarea
                        name="observation"
                        value={formData.observation}
                        onChange={handleInputChange}
                        rows={5}
                        cols={50}
                        className="fg1-textobservation"
                    />
                </div>
            </div>
            <button
                type="button"
                onClick={handleUpdateConfirmation}
                style={{width: "300px"}}
                className="button"
            >
                Mettre à jour
            </button>
            <div className="dataTable">
                <div className="tableContainer">
                    <div style={{textAlign: "left"}}>
                        <Link to="/Rate">
                            <button
                                type="button"
                                style={{width: "150px", marginTop: "20px"}}
                                className="button"
                            >
                                Page Rate
                            </button>
                        </Link>
                    </div>
                    <table className="table table-etat">
                        <thead className="thead">
                        <tr>
                            <th className="creation">Date de Création</th>
                            {/* New Column */}
                            <th>R 17ms</th>
                            <th>R 25ms</th>
                            <th>R 42ms</th>
                            <th>R 65ms</th>
                            <th>R 100ms</th>
                            <th>Ligne de tir</th>
                            <th>A-E-I</th>
                            <th>Observation</th>
                            <th></th>
                            <th></th>
                            <th></th>
                            {/* Added for PDF button */}
                        </tr>
                        </thead>
                        <tbody>
                        {data.map((item, index) => (
                            <tr key={index}>
                                <td>{formatDate(item.created_at)}</td>
                                {/* New Column */}
                                <td>{item.R_17ms}</td>
                                <td>{item.R_25ms}</td>
                                <td>{item.R_42ms}</td>
                                <td>{item.R_65ms}</td>
                                <td>{item.R_100ms}</td>
                                <td>{item.ligne_de_tir}</td>
                                <td>{item.A_E_I}</td>
                                <td>{item.observation}</td>
                                <td>
                                    <button
                                        style={{padding: "5px", width: "100px"}}
                                        onClick={() => handleEdit(item)}
                                        className="button"
                                    >
                                        Modifier
                                    </button>
                                </td>
                                <td>
                                    <button
                                        style={{padding: "5px", width: "100px"}}
                                        onClick={() => handleDeleteConfirmation(item.id)}
                                        className="button"
                                    >
                                        Supprimer
                                    </button>
                                </td>
                                <td>
                                    <button
                                        style={{padding: "5px", width: "100px"}}
                                        onClick={() => generatePDF(item)}
                                        className="button"
                                    >
                                        Générer PDF
                                    </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {isUpdatePopupOpen && (
                <ConfirmationPopup
                    message="Êtes-vous sûr de vouloir modifier les données de cette ligne ?"
                    onConfirm={handleUpdateConfirm}
                    onClose={() => setIsUpdatePopupOpen(false)}
                />
            )}
            {isDeletePopupOpen && (
                <ConfirmationPopup
                    message="Êtes-vous sûr de vouloir supprimer ces données ?"
                    onConfirm={handleDeleteConfirm}
                    onClose={() => setIsDeletePopupOpen(false)}
                />
            )}
        </div>
    );
}

export default GestionRate;
