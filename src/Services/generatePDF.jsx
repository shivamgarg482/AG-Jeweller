import jsPDF from "jspdf";
import "jspdf-autotable";
import { useContext } from "react";
import { DataContext } from "../Context/cardData";
import imgLogo from "../assets/logo.png";

const GeneratePDF = () => {
  const ScannedData = useContext(DataContext);
  const cardDataArray = ScannedData.data;
  const { userData, selectedCompany } = useContext(DataContext);
  let fileName = userData.ufileName || selectedCompany;
  // Create a new jsPDF instance
  const doc = new jsPDF();

  // Define the table columns and rows
  const columns = ["Serial No.", "GWT", "NWT", "Less", "Rs."];
  const rows = cardDataArray.map((card, index) => [
    index + 1, // Serial number
    parseFloat(card.grossWeight),
    parseFloat(card.netWeight),
    parseFloat(card.less),
    parseFloat(card.rupees),
  ]);

  // Calculate the total values
  const totalGWT = rows.reduce((total, row) => total + row[1], 0).toFixed(3);
  const totalNWT = rows.reduce((total, row) => total + row[2], 0).toFixed(3);
  const totalLess = rows.reduce((total, row) => total + row[3], 0).toFixed(3);
  const totalRs = rows.reduce((total, row) => total + row[4], 0).toFixed(3);

  // Add an image to the left side
  const logoImg = new Image();
  logoImg.src = `${imgLogo}`;
  doc.addImage(logoImg, "PNG", 10, 10, 50, 50);
  const addressLines = doc.splitTextToSize(userData.uAddress, 90);
  doc.setFontSize(12);

  doc.text(110, 20, `Customer Name: ${userData.uCustomerName}`);
  const addressLineHeight = 6;
  const addressXPos = 110;
  const dataXPos = 130;

  // Display the "Address" label only once
  doc.text(addressXPos, 30, `Address:`);

  let yPos = 30;
  addressLines.forEach((line) => {
    doc.text(dataXPos, yPos, line);
    yPos += addressLineHeight;
  });

  doc.text(110, yPos + 5, `Phone Number: ${userData.uPhoneNumber}`);
  doc.text(110, yPos + 15, `Email: ${userData.uEmail}`);
  doc.text(110, yPos + 25, `HUID: ${userData.uHUID}`);
  doc.text(110, yPos + 35, `GWT: ${userData.uGWT}`);

  // Create the table with the autotable plugin
  doc.autoTable({
    head: [columns],
    body: [...rows, ["Total", totalGWT, totalNWT, totalLess, totalRs]], // Add the total row
    startY: 90,
    tableLineWidth: 0.2,
    tableLineColor: [0, 0, 0],
    didDrawCell: function (data) {
      // Add cell borders
      doc.rect(data.cell.x, data.cell.y, data.cell.width, data.cell.height);
      doc.setDrawColor(0);
      doc.setLineWidth(0.1);
      doc.line(
        data.cell.x,
        data.cell.y + data.cell.height,
        data.cell.x + data.cell.width,
        data.cell.y + data.cell.height
      );
      doc.line(
        data.cell.x + data.cell.width,
        data.cell.y,
        data.cell.x + data.cell.width,
        data.cell.y + data.cell.height
      );
    },
  });

  // doc.save(`${userData.ufileName}.pdf`);
  doc.save(`${fileName}.pdf`);
};

export default GeneratePDF;
