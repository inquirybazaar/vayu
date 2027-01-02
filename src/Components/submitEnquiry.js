import axios from "axios";

export async function submitEnquiry({
  name,
  phone,
  email = "",
  product = "N/A",
  message = "",
  place = "N/A",
  platform = "Website Form",
  platformEmail = "support@eutair.com",
}) {
  if (!/^\d{10}$/.test(phone)) {
    return { success: false, message: "Enter a valid 10-digit phone number" };
  }

  try {
    const selectedProduct =
      typeof product === "string" && product.trim()
        ? product.trim()
        : "N/A";

    const formData = {
      platform,
      supplierToken: "6a9fe072d936bdc2bb1d990f",
      platformEmail,
      name,
      phone,
      email,
      product: selectedProduct,
      message,
      place,
    };

    const { data } = await axios.post(
      "https://brandbnalo.com/api/form/add",
      formData
    );

    if (data?.success) {
      const whatsappText = `Hi, I am ${name}.
Email: ${email}
Product: ${selectedProduct}
Message: ${message}
Contact: ${phone}`;

      window.setTimeout(() => {
        window.open(
          `https://wa.me/919582911766?text=${encodeURIComponent(whatsappText)}`,
          "_blank",
          "noopener,noreferrer"
        );
      }, 1000);

      return {
        success: true,
        message: "✅ Your enquiry has been submitted successfully!",
      };
    }

    return { success: false, message: "❌ Failed to send. Please try again." };
  } catch (error) {
    console.error(error);
    return { success: false, message: "❌ Server error. Try again later." };
  }
}
