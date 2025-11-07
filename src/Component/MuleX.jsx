import React from "react";
import { Container } from "react-bootstrap";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import ResultData from "./ResultData";

function MuleX() {
  return (
    <div className="mt-5">
      <Container>
        <Tabs defaultActiveKey="DataWeave" className="mb-3">
          <Tab eventKey="DataWeave" title="DataWeave">
            <ResultData />
          </Tab>
          <Tab eventKey="profile" title="Profile">
            Tab content for Profile
          </Tab>
          <Tab eventKey="contact" title="Contact">
            Tab content for Contact
          </Tab>
        </Tabs>
      </Container>
    </div>
  );
}
export default MuleX;
