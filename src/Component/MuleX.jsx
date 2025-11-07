import React from "react";
import { Container } from "react-bootstrap";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import AddData from "./AddData";
import ResultData from "./ResultData";

function MuleX() {
  return (
    <div className="mt-5">
      <Container>
        <Tabs defaultActiveKey="Data Weave" className="mb-3">
          <Tab eventKey="Data Weave" title="Data Weave">
            <AddData />
            <ResultData />
          </Tab>

          <Tab eventKey=" Create RAML" title=" Create RAML">
            <AddData />
            <ResultData />
          </Tab>

          <Tab eventKey="Sample For RAML" title="Sample For RAML">
            <AddData />
            <ResultData />
          </Tab>
          <Tab eventKey="Sample For XSD" title="Sample For XSD">
            <AddData />
            <ResultData />
          </Tab>
        </Tabs>
      </Container>
    </div>
  );
}
export default MuleX;
