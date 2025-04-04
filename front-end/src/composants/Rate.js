import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Rate.css"; // Assurez-vous d'utiliser le bon chemin pour votre fichier CSS
import ConfirmationPopup from "./ConfirmationPopup";
import SuccessMessage from "./SuccessMessage";
import okImage from '../images/ok.png';
import {Link} from "react-router-dom";

const Rate = () => {
    const [isAddPopupOpen, setIsAddPopupOpen] = useState(false);
    const [isEmptyPopupOpen, setIsEmptyPopupOpen] = useState(false);
    const [data, setData] = useState(null);
    const [successMessage, setSuccessMessage] = useState("");
    // Déclaration des états pour les champs du formulaire
    const [formData, setFormData] = useState({
        R_17ms: "",
        R_25ms: "",
        R_42ms: "",
        R_65ms: "",
        R_100ms: "",
        ligne_de_tir: "",
        A_E_I: "",
        observation: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const fetchData = async () => {
        try {
            const response = await axios.get("http://127.0.0.1:8000/api/rate");
            setData(response.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => {
        fetchData();
        fetchLastEnteredId();
    }, []);

    const handleClearForm = () => {
        setFormData({
            R_17ms: "",
            R_25ms: "",
            R_42ms: "",
            R_65ms: "",
            R_100ms: "",
            ligne_de_tir: "",
            A_E_I: "",
            observation: "",
        });
    };

    // Fonction pour gérer l'envoi des données au backend
    const handleAddConfirm = async () => {
        setIsAddPopupOpen(false);
        try {
            const response = await fetch("http://127.0.0.1:8000/api/rate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                const responseData = await response.json();
                console.log("Données ajoutées avec succès :", responseData); // Affiche la réponse JSON du serveur
                setSuccessMessage("Données ajoutées avec succès !");
                setTimeout(() => {
                    setSuccessMessage("");
                }, 2000);
                fetchData(); // Recharger les données après ajout
                handleClearForm(); // Réinitialiser le formulaire après ajout
            } else {
                console.error("Erreur lors de l'ajout de données :", await response.text());
            }
        } catch (error) {
            console.error("Erreur réseau:", error);
        }
    };

    const handleAddConfirmation = (event) => {
        event.preventDefault(); // Empêche le comportement par défaut du formulaire
        const isFormFilled = Object.values(formData).every(value => value !== "");
        if (isFormFilled) {
            setIsAddPopupOpen(true);
        } else {
            setIsEmptyPopupOpen(true);
        }
    };

    const handleClosePopup = () => {
        setIsAddPopupOpen(false);
        setIsEmptyPopupOpen(false);
    };

    const fetchLastEnteredId = async () => {
        try {
            const response = await axios.get("http://127.0.0.1:8000/api/commandes");
            const data = response.data;

            if (data.length > 0) {
                const lastEntry = data[data.length - 1];

                setFormData({
                    ...formData,
                    numero_commande: lastEntry.Num_Commande.toString(),
                });
            }
        } catch (error) {
            console.error("Error fetching last entered ID:", error);
        }
    };

    return (
        <>
            <div className="anacont">
                <img style={{margin: "0px"}} src={okImage} alt="ok" className="img"/>
                <form className="formRate">
                    {successMessage && <SuccessMessage>{successMessage}</SuccessMessage>}
                    <table>
                        <tr>
                            <td>
                                <div className="form-group">
                                    <label htmlFor="R_17ms">R 17ms</label>
                                    <input
                                        type="number"
                                        name="R_17ms"
                                        value={formData.R_17ms}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </td>
                            <td>
                                <div className="form-group">
                                    <label htmlFor="R_25ms">R 25ms</label>
                                    <input
                                        type="number"
                                        name="R_25ms"
                                        value={formData.R_25ms}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div className="form-group">
                                    <label htmlFor="R_42ms">R 42ms</label>
                                    <input
                                        type="number"
                                        name="R_42ms"
                                        value={formData.R_42ms}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </td>
                            <td>
                                <div className="form-group">
                                    <label htmlFor="R_65ms">R 65ms</label>
                                    <input
                                        type="number"
                                        name="R_65ms"
                                        value={formData.R_65ms}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div className="form-group">
                                    <label htmlFor="R_100ms">R 100ms</label>
                                    <input
                                        type="number"
                                        name="R_100ms"
                                        value={formData.R_100ms}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </td>
                            <td>
                                <div className="form-group">
                                    <label htmlFor="ligne_de_tir">ligne de tir</label>
                                    <input
                                        type="number"
                                        name="ligne_de_tir"
                                        value={formData.ligne_de_tir}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div className="form-group">
                                    <label htmlFor="A_E_I">A-E-I</label>
                                    <input
                                        type="number"
                                        name="A_E_I"
                                        value={formData.A_E_I}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <td colSpan={2}>
                                <div className="form-group">
                                    <label htmlFor="observation">
                                        Observation
                                    </label>
                                    <textarea
                                        name="observation"
                                        value={formData.observation}
                                        onChange={handleChange}
                                        rows={5}
                                        cols={50}
                                        className="fg1-textobservation"
                                    />
                                </div>
                            </td>
                        </tr>

                    </table>

                    <div className="form-row">
                        <button
                            className="btn btn-clear"
                            onClick={handleAddConfirmation}
                            style={{width: "50%", marginTop: "10px"}}>
                            Ajouter
                        </button>
                        <button className="btn" onClick={handleClearForm} style={{width: "50%", marginTop: "10px"}}>
                            Effacer
                        </button>
                        <Link to="/GestionRate">
                            <button className="btn btn-clear" style={{width: "50%", marginTop: "10px"}}>GestionRate
                            </button>
                        </Link>
                        {/* Popup pour la confirmation de l'ajout */}
                        {isAddPopupOpen && (
                            <ConfirmationPopup
                                message="Êtes-vous sûr de vouloir ajouter ces données ?"
                                onConfirm={handleAddConfirm}
                                onCancel={() => setIsAddPopupOpen(false)}
                            />
                        )}
                        {/* Popup si le formulaire est incomplet */}
                        {isEmptyPopupOpen && (
                            <ConfirmationPopup
                                message="Veuillez remplir tous les champs avant de soumettre."
                                onConfirm={() => setIsEmptyPopupOpen(false)}
                            />
                        )}
                    </div>
                </form>

            </div>
        </>
    );

};

export default Rate;
