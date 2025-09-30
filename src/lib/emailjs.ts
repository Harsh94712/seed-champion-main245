import emailjs from '@emailjs/browser';

emailjs.init({
  publicKey: "v4c3QADI5DMjlFyHn",
});

export const sendEmail = async (templateParams: any) => {
  try {
    const response = await emailjs.send(
      'default_service', // service ID
      'template_qy0kdqx', // template ID
      templateParams
    );
    return response;
  } catch (error) {
    console.error('Email send failed:', error);
    throw error;
  }
};