// import { useContext, useState } from "react";
// import { AppContext } from "../../context/AppContextProvider";
// import "./CartSummary.css";
// import { createOrder, deleteOrder } from "../../service/OrderService";
// import { toast } from "react-toastify";
// import {
//   createRazorpayOrder,
//   verifyRazorpayPayment,
// } from "../../service/PaymentService";
// import { AppConstants } from "../../utils/constants";
// import ReceiptPopup from "../ReceiptPopup/ReceiptPopup";



// const CartSummary= (
//     {
//         customerName,
//         setCustomerName,
//         mobileNumber,
//         setMobileNumber,
//     }
// ) =>{
//    const {cartItems,clearCart}= useContext(AppContext);
//    const [isProcessing,setIsProcessing]= useState(false);
//    const [orderDetails,setOrderDetails]=useState(null);
//    const [showPopup, setShowPopup]= useState(false);
//    const totalAmount= cartItems.reduce(
//     (total,item)=>total+item.price * item.quantity,0
//    );

//    const [paymentMethod, setPaymentMethod] = useState("");

//    console.log(orderDetails);
//    const tax=totalAmount* 0.01;
//    const grandTotal= totalAmount+tax;

//    const clearAll=()=>{
//        setCustomerName("");
//        setMobileNumber("");
//        clearCart();
//    };

//    const placeOrder=()=>{
//     console.log("placed....");
//     setShowPopup(true);
//     clearAll();
//    };

//    const handleinterReceipt=()=>{
//     window.print();
//    };
//    const loadRazorpayScript = () => {
//     return new Promise((resolve, reject) => {
//       const script = document.createElement("script");
//       script.src = "https://checkout.razorpay.com/v1/checkout.js";
//       script.onload = () => resolve(true);
//       script.onerror = () => resolve(false);

//       document.body.appendChild(script);
//     });
//   };

//     const deleteOrderOnFailure = async (orderId) => {
//     try {
//       await deleteOrder(orderId);
//     } catch (error) {
//       console.error("Failed to delete order:", error);
//       toast.error("Something went wrong while deleting the order.");
//     }
//   };

//   const completePayment = async (paymentMode) => {
//     if (!customerName || !mobileNumber) {
//       toast.error("Please enter customer name and mobile number.");
//       return;
//     }

//     if (cartItems.length === 0) {
//       toast.error("Cart is empty. Please add items to the cart.");
//       return;
//     }
//     setIsProcessing(true);
//     const orderData = {
//       customerName,
//       phoneNumber: mobileNumber,
//       cartItems,
//       subtotal: totalAmount,
//       tax,
//       grandTotal,
//       paymentMethod: paymentMode.toUpperCase(),
//     };
//     try {
//       const response = await createOrder(orderData);
//       const savedData = response.data;
//       if (response.status === 201 && paymentMode === "cash") {
//         toast.success("Cash received successfully!");
//         setOrderDetails(response.data);
//       } else if (response.status === 201 && paymentMode === "upi") {
//         const razorpayLoaded = await loadRazorpayScript();
//         if (!razorpayLoaded) {
//           toast.error("Razorpay SDK failed to load. Please try again later.");
//           deleteOrderOnFailure(savedData.orderId);
//           return;
//         }
//         const razorpayResponse = await createRazorpayOrder({
//           amount: savedData.grandTotal,
//           currency: "INR",
//         });
//         const options = {
//           key: AppConstants.RAZORPAY_KEY_ID,
//           amount: razorpayResponse.data.amount,
//           currency: razorpayResponse.data.currency,
//           order_id: razorpayResponse.data.id,
//           name: "Retail Store",
//           description: "Payment for order",
//           handler: async (response) => {
//             await verifyPaymentHandler(response, savedData);
//           },
//           prefill: {
//             name: customerName,
//             contact: mobileNumber,
//           },
//           theme: {
//             color: "#3399cc",
//           },
//           modal: {
//             ondismiss: async () => {
//               await deleteOrderOnFailure(savedData.orderId);
//               toast.error("Payment cancelled");
//             },
//           },
//         };
//         const razorpay = new window.Razorpay(options);
//         razorpay.on("payment.failed", async (response) => {
//           await deleteOrderOnFailure(savedData.orderId);
//           toast.error("Payment failed. Please try again.");
//           console.error(response.error.description);
//         });
//         razorpay.open();
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error("Payment processing failed");
//     } finally {
//       setIsProcessing(false);
//     }
//   };
//   const verifyPaymentHandler = async (response, savedOrder) => {
//     console.log(response);
//     const paymentData = {
//       razorpayOrderId: response.razorpay_order_id,
//       razorpayPaymentId: response.razorpay_payment_id,
//       razorpaySignature: response.razorpay_signature,
//       orderId: savedOrder.orderId,
//     };
//     try {
//       const paymentResponse = await verifyRazorpayPayment(paymentData);
//       if (paymentResponse.status === 200) {
//         toast.success("Payment verified successfully!");
//         setOrderDetails({
//           ...savedOrder,
//           paymentDetails: {
//             razorpayOrderId: response.razorpay_order_id,
//             razorpayPaymentId: response.razorpay_payment_id,
//             razorpaySignature: response.razorpay_signature,
//           },
//         });
//       } else {
//         toast.error("Payment processing failed");
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error("Payment verification failed. Please try again.");
//     }
//   };
//   return (
//     <div className="mt-2">
//       <div className="cart-summary-details">
//         <div className="d-flex justify-content-between mb-2">
//           <span className="text-light">Item</span>
//           <span className="text-light">{totalAmount.toFixed(2)}</span>
//         </div>
//         <div className="d-flex justify-content-between mb-2">
//           <span className="text-light">Tax(1%)</span>
//           <span className="text-light">{tax.toFixed(2)}</span>
//         </div>
//         <div className="d-flex justify-content-between mb-4">
//           <span className="text-light">Total:</span>
//           <span className="text-light">{grandTotal.toFixed(2)}</span>
//         </div>
//       </div>
//       <div className="d-flex gap-3">
//         <button
//           className="btn btn-success flex-grow-1"
//           onClick={() => completePayment("cash")}
//           disabled={isProcessing}
//         >
//           {isProcessing ? "Processing..." : "Cash"}
//         </button>
//         <button
//           className="btn btn-primary flex-grow-1"
//           onClick={() => completePayment("upi")}
//           disabled={isProcessing}
//         >
//           {isProcessing ? "Processing..." : "UPI"}
//         </button>
//       </div>
//       <div className="d-flex gap-3 mt-3">
//         <button
//           className="btn btn-warning flex-grow-1"
//           onClick={placeOrder}
//           disabled={isProcessing || cartItems.length == 0}
//         >
//           Place Order
//         </button>
//       </div>
//       {showPopup && (
//         <ReceiptPopup
//           orderDetails={{
//             ...orderDetails,
//             razorpayOrderId: orderDetails.paymentDetails?.razorpayOrderId,
//             razorpayPaymentId: orderDetails.paymentDetails?.razorpayPaymentId,
//           }}
//           onClose={() => {
//             setShowPopup(false);
//           }}
//           onPrint={handlePrintReceipt}
//         />
//       )}
//     </div>
//   );

// }

// export default CartSummary;

import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContextProvider";
import "./CartSummary.css";
import { createOrder, deleteOrder } from "../../service/OrderService";
import { toast } from "react-toastify";
import {
  createRazorpayOrder,
  verifyRazorpayPayment,
} from "../../service/PaymentService";
import { AppConstants } from "../../utils/constants";
import ReceiptPopup from "../ReceiptPopup/ReceiptPopup";

const CartSummary = ({
  customerName,
  setCustomerName,
  mobileNumber,
  setMobileNumber,
}) => {
  const { cartItems, clearCart } = useContext(AppContext);

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");

  // =========================
  // CALCULATE TOTAL
  // =========================

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const tax = totalAmount * 0.01;
  const grandTotal = totalAmount + tax;

  // =========================
  // CLEAR CART + CUSTOMER DATA
  // =========================

  const clearAll = () => {
    setCustomerName("");
    setMobileNumber("");
    setPaymentMethod("");
    clearCart();
  };

  // =========================
  // PRINT RECEIPT
  // =========================

  const handlePrintReceipt = () => {
    window.print();
  };

  // =========================
  // LOAD RAZORPAY SCRIPT
  // =========================

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);

      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  // =========================
  // DELETE ORDER IF PAYMENT FAILS
  // =========================

  const deleteOrderOnFailure = async (orderId) => {
    try {
      await deleteOrder(orderId);
    } catch (error) {
      console.error("Failed to delete order:", error);

      toast.error("Something went wrong while deleting the order.");
    }
  };

  // =========================
  // VERIFY RAZORPAY PAYMENT
  // =========================

  const verifyPaymentHandler = async (response, savedOrder) => {
    console.log("Razorpay Response:", response);

    const paymentData = {
      razorpayOrderId: response.razorpay_order_id,
      razorpayPaymentId: response.razorpay_payment_id,
      razorpaySignature: response.razorpay_signature,
      orderId: savedOrder.orderId,
    };

    try {
      const paymentResponse =
        await verifyRazorpayPayment(paymentData);

      if (paymentResponse.status === 200) {
        toast.success("Payment verified successfully!");

        setOrderDetails({
          ...savedOrder,
          paymentDetails: {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          },
        });

        setShowPopup(true);

        clearAll();
      } else {
        toast.error("Payment verification failed.");
      }
    } catch (error) {
      console.error("Payment verification error:", error);

      toast.error(
        "Payment verification failed. Please try again."
      );
    }
  };

  // =========================
  // COMPLETE PAYMENT
  // =========================

  const completePayment = async (paymentMode) => {
    // Payment method validation
    if (!paymentMode) {
      toast.error("Please select Cash or UPI.");
      return;
    }

    // Customer validation
    if (!customerName || !mobileNumber) {
      toast.error(
        "Please enter customer name and mobile number."
      );
      return;
    }

    // Cart validation
    if (cartItems.length === 0) {
      toast.error(
        "Cart is empty. Please add items to the cart."
      );
      return;
    }

    setIsProcessing(true);

    const orderData = {
      customerName: customerName,
      phoneNumber: mobileNumber,
      items: cartItems,
      subtotal: totalAmount,
      tax: tax,
      grandTotal: grandTotal,
      paymentMethod: paymentMode.toUpperCase(),
    };

    console.log("Order Data:", orderData);

    try {
      // =========================
      // CREATE ORDER
      // =========================

      const response = await createOrder(orderData);

      console.log("Create Order Response:", response);

      const savedData = response.data;

      // =========================
      // CASH PAYMENT
      // =========================

      if (
        response.status === 201 &&
        paymentMode === "cash"
      ) {
        toast.success("Order placed successfully!");

        setOrderDetails(savedData);

        setShowPopup(true);

        clearAll();

        return;
      }

      // =========================
      // UPI PAYMENT
      // =========================

      if (
        response.status === 201 &&
        paymentMode === "upi"
      ) {
        // Load Razorpay
        const razorpayLoaded =
          await loadRazorpayScript();

        if (!razorpayLoaded) {
          toast.error(
            "Razorpay SDK failed to load. Please try again later."
          );

          await deleteOrderOnFailure(
            savedData.orderId
          );

          return;
        }

        // Create Razorpay order
        const razorpayResponse =
          await createRazorpayOrder({
            amount: savedData.grandTotal,
            currency: "INR",
          });

        console.log(
          "Razorpay Order:",
          razorpayResponse.data
        );

        // Razorpay configuration
        const options = {
          key: AppConstants.RAZORPAY_KEY_ID,

          amount: razorpayResponse.data.amount,

          currency:
            razorpayResponse.data.currency,

          order_id:
            razorpayResponse.data.id,

          name: "Retail Store",

          description: "Payment for order",

          handler: async (razorpayResponse) => {
            await verifyPaymentHandler(
              razorpayResponse,
              savedData
            );
          },

          prefill: {
            name: customerName,
            contact: mobileNumber,
          },

          theme: {
            color: "#3399cc",
          },

          modal: {
            ondismiss: async () => {
              await deleteOrderOnFailure(
                savedData.orderId
              );

              toast.error("Payment cancelled.");

              setIsProcessing(false);
            },
          },
        };

        // Create Razorpay instance
        const razorpay =
          new window.Razorpay(options);

        // Payment failed
        razorpay.on(
          "payment.failed",
          async (response) => {
            console.error(
              "Razorpay Payment Failed:",
              response.error
            );

            await deleteOrderOnFailure(
              savedData.orderId
            );

            toast.error(
              "Payment failed. Please try again."
            );
          }
        );

        // Open Razorpay
        razorpay.open();
      }
     } catch (error) {
  console.error("========== ORDER ERROR ==========");
  console.error("Error:", error);
  console.error("Status:", error.response?.status);
  console.error("Response:", error.response?.data);
  console.error("URL:", error.config?.url);
  console.error("Method:", error.config?.method);
  console.error("================================");

  toast.error(
    error.response?.data?.message ||
    `Order failed (${error.response?.status || "Unknown error"})`
  );
} finally {
      setIsProcessing(false);
    }
  };

  // =========================
  // JSX
  // =========================

  return (
    <div className="mt-2">

      {/* =========================
          CART SUMMARY
      ========================= */}

      <div className="cart-summary-details">

        <div className="d-flex justify-content-between mb-2">
          <span className="text-light">
            Item
          </span>

          <span className="text-light">
            {totalAmount.toFixed(2)}
          </span>
        </div>

        <div className="d-flex justify-content-between mb-2">
          <span className="text-light">
            Tax (1%)
          </span>

          <span className="text-light">
            {tax.toFixed(2)}
          </span>
        </div>

        <div className="d-flex justify-content-between mb-4">
          <span className="text-light">
            Total:
          </span>

          <span className="text-light">
            {grandTotal.toFixed(2)}
          </span>
        </div>

      </div>

      {/* =========================
          PAYMENT METHOD
      ========================= */}

      <div className="d-flex gap-3">

        {/* CASH */}

        <button
          type="button"
          className={`btn ${
            paymentMethod === "cash"
              ? "btn-success"
              : "btn-outline-success"
          } flex-grow-1`}
          onClick={() =>
            setPaymentMethod("cash")
          }
          disabled={isProcessing}
        >
          Cash
        </button>

        {/* UPI */}

        <button
          type="button"
          className={`btn ${
            paymentMethod === "upi"
              ? "btn-primary"
              : "btn-outline-primary"
          } flex-grow-1`}
          onClick={() =>
            setPaymentMethod("upi")
          }
          disabled={isProcessing}
        >
          UPI
        </button>

      </div>

      {/* =========================
          SELECTED PAYMENT MESSAGE
      ========================= */}

      {paymentMethod && (
        <div className="text-center mt-2">
          <small className="text-light">
            Selected Payment:{" "}
            <strong>
              {paymentMethod.toUpperCase()}
            </strong>
          </small>
        </div>
      )}

      {/* =========================
          PLACE ORDER
      ========================= */}

      <div className="d-flex gap-3 mt-3">

        <button
          type="button"
          className="btn btn-warning flex-grow-1"
          onClick={() =>
            completePayment(paymentMethod)
          }
          disabled={
            isProcessing ||
            cartItems.length === 0 ||
            !paymentMethod
          }
        >
          {isProcessing
            ? "Processing..."
            : "Place Order"}
        </button>

      </div>

      {/* =========================
          RECEIPT POPUP
      ========================= */}

      {showPopup && orderDetails && (
        <ReceiptPopup
          orderDetails={{
            ...orderDetails,

            razorpayOrderId:
              orderDetails.paymentDetails
                ?.razorpayOrderId,

            razorpayPaymentId:
              orderDetails.paymentDetails
                ?.razorpayPaymentId,
          }}

          onClose={() => {
            setShowPopup(false);
          }}

          onPrint={handlePrintReceipt}
        />
      )}

    </div>
  );
};

export default CartSummary;