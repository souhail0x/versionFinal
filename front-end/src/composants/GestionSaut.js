import React, { useState, useEffect } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import SuccessMessage from "./SuccessMessage";
import ConfirmationPopup from "./ConfirmationPopup";
import "../styles/GestionRate.css";
import 'jspdf-autotable';
import { Link } from "react-router-dom";

function GestionSaut() {
    const [data, setData] = useState([]);
    const [formData, setFormData] = useState({
        id: "",
        date: "",
        numero_execution: "",
        numero_commande: "",
        h_arrivee_camions: "",
        blf_artifices: "",
        effictif: "",
        blf_ammonix: "",
        bs_tovex_artifices: "",
        son: "",
        blf_tovex: "",
        type: "",
        frequence: "",
        heure_tir: "",
        bs_ammonix: "",
        vitesse: "",
        observation: "",
        created_at: "",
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
            const response = await axios.get("http://127.0.0.1:8000/api/sautage");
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
            await axios.put(`http://127.0.0.1:8000/api/sautage/${formData.id}`, formData);
            setSuccessMessage("Données modifiées avec succès !");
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
            await axios.delete(`http://127.0.0.1:8000/api/sautage/${id}`);
            setSuccessMessage("Données supprimées avec succès !");
            fetchData();
        } catch (error) {
            console.error("Error deleting data:", error);
        }
    };

    const resetForm = () => {
        setFormData({
            id: "",
            date: "",
            numero_execution: "",
            numero_commande: "",
            h_arrivee_camions: "",
            blf_artifices: "",
            effictif: "",
            blf_ammonix: "",
            bs_tovex_artifices: "",
            son: "",
            blf_tovex: "",
            type: "",
            frequence: "",
            heure_tir: "",
            bs_ammonix: "",
            vitesse: "",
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
            ["Date de Création", "date", "h_arrivee_camions", "blf_artifices", "effictif", "blf_ammonix", "bs_tovex_artifices"],
            [
                formatDate1(item.created_at),
                item.date,
                item.h_arrivee_camions,
                item.blf_artifices,
                item.effictif,
                item.blf_ammonix,
                item.bs_tovex_artifices
            ]
        ];

        const secondTableData = [
            ["son", "blf_tovex", "type", "frequence", "heure_tir", "bs_ammonix", "vitesse", "observation"],
            [
                item.son,
                item.blf_tovex,
                item.type,
                item.frequence,
                item.heure_tir,
                item.bs_ammonix,
                item.vitesse,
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
                fillColor: [200, 200, 200], // Couleur de fond des en-têtes
                textColor: [0, 0, 0], // Couleur du texte des en-têtes
                fontSize: 12,
                fontStyle: 'bold'
            },
            bodyStyles: {
                fillColor: [255, 255, 255], // Couleur de fond des cellules
                textColor: [0, 0, 0], // Couleur du texte des cellules
                fontSize: 10,
                fontStyle: 'normal'
            },
            alternateRowStyles: {
                fillColor: [245, 245, 245] // Couleur de fond des lignes alternées
            },
            tableLineColor: [0, 0, 0], // Couleur des bordures du tableau
            tableLineWidth: 0.1,
            margin: { left: paragraphX, right: paragraphX }
        });

        const secondTableY = doc.autoTable.previous.finalY + 3; // Déplacer le second tableau vers le bas après le premier tableau
        doc.autoTable({
            startY: secondTableY,
            head: [secondTableData[0]], // En-tête du tableau
            body: [secondTableData[1]],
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
                fillColor: [200, 200, 200], // Couleur de fond des en-têtes
                textColor: [0, 0, 0], // Couleur du texte des en-têtes
                fontSize: 12,
                fontStyle: 'bold'
            },
            bodyStyles: {
                fillColor: [255, 255, 255], // Couleur de fond des cellules
                textColor: [0, 0, 0], // Couleur du texte des cellules
                fontSize: 10,
                fontStyle: 'normal'
            },
            alternateRowStyles: {
                fillColor: [245, 245, 245] // Couleur de fond des lignes alternées
            },
            tableLineColor: [0, 0, 0], // Couleur des bordures du tableau
            tableLineWidth: 0.1,
            margin: { left: paragraphX, right: paragraphX }
        });

        const fileName = `sautage_${item.id}.pdf`;
        const textUnderTableMargin = 30; // Marge entre le tableau et le texte
        const textUnderTableY = doc.autoTable.previous.finalY + textUnderTableMargin; // Déplacer le texte sous le tableau
        doc.text("SUPERVISEUR OCP", paragraphX, textUnderTableY);
        doc.text("Chef de Projet Demandeur", doc.internal.pageSize.width / 2, textUnderTableY);
        doc.save(fileName);
    };

    return (
        <div className="containerGestion">
            <h1 style={{color: "white", marginBottom: "30px"}}>Gestions des sautages</h1>
            {successMessage && <SuccessMessage message={successMessage}/>}
            <br/>
            <div className="formRow" style={{marginLeft: "130px", marginRight: "130px"}}>
                <div className="formGroup">
                    <label>R 17ms:</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 17ms:</label>
                    <input
                        type="number"
                        name="numero_commande"
                        value={formData.numero_commande}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 17ms:</label>
                    <input
                        type="text"
                        name="h_arrivee_camions"
                        value={formData.h_arrivee_camions}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 17ms:</label>
                    <input
                        type="text"
                        name="blf_artifices"
                        value={formData.blf_artifices}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 17ms:</label>
                    <input
                        type="text"
                        name="effictif"
                        value={formData.effictif}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 17ms:</label>
                    <input
                        type="text"
                        name="blf_ammonix"
                        value={formData.blf_ammonix}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 25ms:</label>
                    <input
                        type="text"
                        name="bs_tovex_artifices"
                        value={formData.bs_tovex_artifices}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 42ms:</label>
                    <input
                        type="number"
                        name="son"
                        value={formData.son}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 65ms:</label>
                    <input
                        type="text"
                        name="blf_tovex"
                        value={formData.blf_tovex}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>R 100ms:</label>
                    <input
                        type="text"
                        name="type"
                        value={formData.type}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>Ligne de tir:</label>
                    <input
                        type="number"
                        name="frequence"
                        value={formData.frequence}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>A-E-I:</label>
                    <input
                        type="text"
                        name="heure_tir"
                        value={formData.heure_tir}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>A-E-I:</label>
                    <input
                        type="text"
                        name="bs_ammonix"
                        value={formData.bs_ammonix}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="formGroup">
                    <label>A-E-I:</label>
                    <input
                        type="number"
                        name="vitesse"
                        value={formData.vitesse}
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
                        <Link to="/sautage">
                            <button
                                type="button"
                                style={{width: "150px", marginTop: "20px"}}
                                className="button"
                            >
                                Page sautage
                            </button>
                        </Link>
                    </div>
                    <table className="table table-etat">
                        <thead className="thead">
                        <tr>
                            <th className="creation">Date de Création</th>
                            {/* New Column */}
                            <th>date</th>
                            <th>numero_execution</th>
                            <th>numero_commande</th>
                            <th>h_arrivee_camions</th>
                            <th>blf_artifices</th>
                            <th>effictif</th>
                            <th>blf_ammonix</th>
                            <th>bs_tovex_artifices</th>
                            <th>son</th>
                            <th>blf_tovex</th>
                            <th>type</th>
                            <th>frequence</th>
                            <th>heure_tir</th>
                            <th>bs_ammonix</th>
                            <th>vitesse</th>
                            <th>observation</th>
                            {/* Added for PDF button */}
                        </tr>
                        </thead>
                        <tbody>
                        {data.map((item, index) => (
                            <tr key={index}>
                                <td>{formatDate(item.created_at)}</td>
                                <td>{item.date}</td>
                                <td>{item.numero_execution}</td>
                                <td>{item.numero_commande}</td>
                                <td>{item.h_arrivee_camions}</td>
                                <td>{item.blf_artifices}</td>
                                <td>{item.effictif}</td>
                                <td>{item.blf_ammonix}</td>
                                <td>{item.bs_tovex_artifices}</td>
                                <td>{item.son}</td>
                                <td>{item.blf_tovex}</td>
                                <td>{item.type}</td>
                                <td>{item.frequence}</td>
                                <td>{item.heure_tir}</td>
                                <td>{item.bs_ammonix}</td>
                                <td>{item.vitesse}</td>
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
                    message="Êtes-vous sûr de vouloir modifier ces données ?"
                    onConfirm={handleUpdateConfirm}
                    onCancel={() => setIsUpdatePopupOpen(false)}
                />
            )}
            {isDeletePopupOpen && (
                <ConfirmationPopup
                    message="Êtes-vous sûr de vouloir supprimer ces données ?"
                    onConfirm={handleDeleteConfirm}
                    onCancel={() => setIsDeletePopupOpen(false)}
                />
            )}
        </div>
    );
}

export default GestionSaut;
