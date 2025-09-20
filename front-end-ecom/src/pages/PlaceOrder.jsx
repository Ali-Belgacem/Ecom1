import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/frontend_assets/assets";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import axios from "axios";

const PlaceOrder = () => {
  const [method, setMethod] = useState("cod");
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
    setRefreshOrders
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const getUserIdFromToken = (token) => {
    try {
      const payload = token.split(".")[1];
      const decoded = JSON.parse(atob(payload));
      return decoded.id;
    } catch (error) {
      console.error("Erreur décodage token:", error);
      toast.error("Erreur d'authentification");
      return null;
    }
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!formData.street || !formData.city || !formData.zipcode) {
      toast.error("Veuillez compléter l'adresse de livraison");
      return;
    }

    try {
      const orderItems = [];
      
      // Préparation des articles
      Object.entries(cartItems).forEach(([productId, sizes]) => {
        Object.entries(sizes).forEach(([size, quantity]) => {
          if (quantity > 0) {
            const product = products.find(p => p._id === productId);
            if (product) {
              orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                image: product.image,
                size,
                quantity
              });
            }
          }
        });
      });

      const userId = getUserIdFromToken(token);
      if (!userId) {
        toast.error("Utilisateur non identifié");
        return;
      }

      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
        userId,
        paymentMethod: method
      };

      const response = await axios.post(
        backendUrl + "/api/order/place",
        orderData,
        { headers: { token } }
      );
      
      if (response.data.success) {
        setCartItems({});
        setRefreshOrders(true);
        navigate("/orders");
        toast.success("Commande passée avec succès !");
      } else {
        toast.error(response.data.message || "Erreur lors de la commande");
      }
    } catch (error) {
      console.error("Erreur commande:", error);
      toast.error(error.response?.data?.message || "Erreur serveur");
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col sm:flex-row justify-between gap-8 pt-5 sm:pt-14 min-h-[80vh] border-t"
    >
      {/* Informations de livraison */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Prénom</label>
            <input
              required
              name="firstName"
              value={formData.firstName}
              onChange={onChangeHandler}
              className="w-full border border-gray-300 rounded px-4 py-2.5"
              placeholder="Votre prénom"
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1">Nom</label>
            <input
              required
              name="lastName"
              value={formData.lastName}
              onChange={onChangeHandler}
              className="w-full border border-gray-300 rounded px-4 py-2.5"
              placeholder="Votre nom"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-4 py-2.5"
            placeholder="email@exemple.com"
          />
        </div>
        
        <div>
          <label className="block text-sm mb-1">Adresse</label>
          <input
            required
            name="street"
            value={formData.street}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-4 py-2.5"
            placeholder="Rue et numéro"
          />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Ville</label>
            <input
              required
              name="city"
              value={formData.city}
              onChange={onChangeHandler}
              className="w-full border border-gray-300 rounded px-4 py-2.5"
              placeholder="Votre ville"
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1">Région</label>
            <input
              required
              name="state"
              value={formData.state}
              onChange={onChangeHandler}
              className="w-full border border-gray-300 rounded px-4 py-2.5"
              placeholder="Votre région"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Code postal</label>
            <input
              required
              name="zipcode"
              value={formData.zipcode}
              onChange={onChangeHandler}
              className="w-full border border-gray-300 rounded px-4 py-2.5"
              placeholder="Code postal"
            />
          </div>
          
          <div>
            <label className="block text-sm mb-1">Pays</label>
            <input
              required
              name="country"
              value={formData.country}
              onChange={onChangeHandler}
              className="w-full border border-gray-300 rounded px-4 py-2.5"
              placeholder="Votre pays"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm mb-1">Téléphone</label>
          <input
            required
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-4 py-2.5"
            placeholder="Numéro de téléphone"
          />
        </div>
      </div>

      {/* Récapitulatif et paiement */}
      <div className="w-full max-w-md mt-8">
        <div className="sticky top-24">
          <CartTotal />
          
          <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
            <Title text1={"PAYMENT"} text2={"METHOD"} />
            
            <div className="mt-4 space-y-3">
              <div
                onClick={() => setMethod("cod")}
                className={`flex items-center gap-3 border p-4 rounded-md cursor-pointer transition ${
                  method === "cod" ? "border-green-500 bg-green-50" : "border-gray-200"
                }`}
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  method === "cod" ? "border-green-500" : "border-gray-300"
                }`}>
                  {method === "cod" && <div className="w-3 h-3 bg-green-500 rounded-full"></div>}
                </div>
                <p className="text-gray-700 font-medium">
                  Paiement à la livraison (Cash)
                </p>
              </div>
              
              <div
                onClick={() => setMethod("stripe")}
                className={`flex items-center gap-3 border p-4 rounded-md cursor-pointer transition ${
                  method === "stripe" ? "border-green-500 bg-green-50" : "border-gray-200"
                }`}
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  method === "stripe" ? "border-green-500" : "border-gray-300"
                }`}>
                  {method === "stripe" && <div className="w-3 h-3 bg-green-500 rounded-full"></div>}
                </div>
                <img className="h-6" src={assets.stripe_logo} alt="Stripe" />
              </div>
              
              <div
                onClick={() => setMethod("razorpay")}
                className={`flex items-center gap-3 border p-4 rounded-md cursor-pointer transition ${
                  method === "razorpay" ? "border-green-500 bg-green-50" : "border-gray-200"
                }`}
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  method === "razorpay" ? "border-green-500" : "border-gray-300"
                }`}>
                  {method === "razorpay" && <div className="w-3 h-3 bg-green-500 rounded-full"></div>}
                </div>
                <img className="h-6" src={assets.razorpay_logo} alt="Razorpay" />
              </div>
            </div>
            
            <button
              type="submit"
              className="w-full mt-8 bg-black text-white py-3.5 font-medium rounded-md hover:bg-gray-800 transition"
            >
              VALIDER LA COMMANDE
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;