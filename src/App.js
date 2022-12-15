import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { connect } from "./redux/blockchain/blockchainActions";
import { fetchData } from "./redux/data/dataActions";
import * as s from "./styles/globalStyles";
import styled from "styled-components";
import headerLogo from './images/M404_HEADER_LOGO_HOME.png';
import mintWindow from './images/M404_WINDOW_MINT_WINDOW.png';
import megaGif from './images/M404_MINT YOUR MEGA_REFLECT.gif';
import walletConnectBorder from './images/M404_WINDOW_button_connect.png';
import walletConnectButton from './images/M404_WINDOW_CONNECT_text.png';
import counterBorder from './images/M404_WINDOW_number_frame.png';
import mintMinus from './images/M404_WINDOW_-_select.png'
import mintPlus from './images/M404_WINDOW_+_select.png'
import mintButton from './images/M404_WINDOW_button_MINT.png';
import termsAndConditions from './images/M404_FOOTER_Terms & Conditions.png';
import openSeaButton from './images/M404_FOOTER_opensea.png';
import twitterButton from './images/M404_FOOTER_twitter.png';
import discordButton from './images/M404_FOOTER_discord.png';
import mintPrice from './images/M404_WINDOW_text_PRICE.png';
import bamProductions from './images/M404_FOOTER_©_2022_BAM_PRODUCTIONS.png'

const truncate = (input, len) =>
  input.length > len ? `${input.substring(0, len)}...` : input;

export const StyledButton = styled.button`
  padding: 10px;
  border-radius: 50px;
  border: none;
  background-color: var(--secondary);
  padding: 10px;
  font-weight: bold;
  color: var(--secondary-text);
  width: 100px;
  cursor: pointer;
  box-shadow: 0px 6px 0px -2px rgba(250, 250, 250, 0.3);
  -webkit-box-shadow: 0px 6px 0px -2px rgba(250, 250, 250, 0.3);
  -moz-box-shadow: 0px 6px 0px -2px rgba(250, 250, 250, 0.3);
  :active {
    box-shadow: none;
    -webkit-box-shadow: none;
    -moz-box-shadow: none;
  }
`;

export const StyledRoundButton = styled.button`
  padding: 10px;
  border-radius: 100%;
  border: none;
  background-color: #fee921;
  padding: 10px;
  font-weight: bold;
  font-size: 15px;
  color: black;
  width: 30px;
  height: 30px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0px 4px 0px -2px rgba(250, 250, 250, 0.3);
  -webkit-box-shadow: 0px 4px 0px -2px rgba(250, 250, 250, 0.3);
  -moz-box-shadow: 0px 4px 0px -2px rgba(250, 250, 250, 0.3);
  :active {
    box-shadow: none;
    -webkit-box-shadow: none;
    -moz-box-shadow: none;
  }
`;

export const ResponsiveWrapper = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: stretched;
  align-items: stretched;
  width: 100%;
  @media (min-width: 767px) {
    flex-direction: row;
  }
`;

export const StyledLogo = styled.img`
  width: 200px;
  @media (min-width: 767px) {
    width: 300px;
  }
  transition: width 0.5s;
  transition: height 0.5s;
`;

export const StyledImg = styled.img`
  box-shadow: 0px 5px 11px 2px rgba(0, 0, 0, 0.7);
  border: 4px dashed var(--secondary);
  background-color: var(--accent);
  border-radius: 100%;
  width: 200px;
  @media (min-width: 900px) {
    width: 250px;
  }
  @media (min-width: 1000px) {
    width: 300px;
  }
  transition: width 0.5s;
`;

export const StyledLink = styled.a`
  color: var(--secondary);
  text-decoration: none;
`;

function App() {
  const dispatch = useDispatch();
  const blockchain = useSelector((state) => state.blockchain);
  const data = useSelector((state) => state.data);
  const [claimingNft, setClaimingNft] = useState(false);
  const [feedback, setFeedback] = useState(<img className="mint-price" src={mintPrice}></img>);
  const [mintAmount, setMintAmount] = useState(1);
  const [counter, setCounter] = useState(0);

  const [CONFIG, SET_CONFIG] = useState({
    CONTRACT_ADDRESS: "",
    SCAN_LINK: "",
    NETWORK: {
      NAME: "",
      SYMBOL: "",
      ID: 0,
    },
    NFT_NAME: "",
    SYMBOL: "",
    MAX_SUPPLY: 1,
    WEI_COST: 0,
    DISPLAY_COST: 0,
    GAS_LIMIT: 0,
    MARKETPLACE: "",
    MARKETPLACE_LINK: "",
    SHOW_BACKGROUND: false,
  });

  const claimNFTs = () => {
    let cost = CONFIG.WEI_COST;
    let gasLimit = CONFIG.GAS_LIMIT;
    let totalCostWei = String(cost * mintAmount);
    let totalGasLimit = String(gasLimit * mintAmount);
    console.log("Cost: ", totalCostWei);
    console.log("Gas limit: ", totalGasLimit);
    setFeedback(`Minting your ${CONFIG.NFT_NAME}...`);
    setClaimingNft(true);

    if (Date.now() < '1671134400000') {
      setFeedback("Mint hasn't started.")
      setClaimingNft(false);
    }

    if (Date.now() > '1671134400000') {
      //mint start

      if (Date.now() < '1671138000000') {
      //phase 1 8-9pmUTC
      blockchain.smartContract.methods
    // Change the method below depending on the phase of the mint
      .TierOneMint(mintAmount)
      .send({
        gasLimit: String(totalGasLimit),
        to: CONFIG.CONTRACT_ADDRESS,
        from: blockchain.account,
        value: totalCostWei,
      })
      .once("error", (err) => {
        console.log(err);
        setFeedback("Sorry, something went wrong please try again later.");
        setClaimingNft(false);
      })
      .then((receipt) => {
        console.log(receipt);
        setFeedback(
          `WOW, the ${CONFIG.NFT_NAME} is yours! go visit Opensea.io to view it.`
        );
        setClaimingNft(false);
        dispatch(fetchData(blockchain.account));
      });
      }
      if (Date.now() > '1671138000000') {
      //phase 2 9pmUTC
      blockchain.smartContract.methods
    // Change the method below depending on the phase of the mint
      .PublicMint(mintAmount)
      .send({
        gasLimit: String(totalGasLimit),
        to: CONFIG.CONTRACT_ADDRESS,
        from: blockchain.account,
        value: totalCostWei,
      })
      .once("error", (err) => {
        console.log(err);
        setFeedback("Sorry, something went wrong please try again later.");
        setClaimingNft(false);
      })
      .then((receipt) => {
        console.log(receipt);
        setFeedback(
          `WOW, the ${CONFIG.NFT_NAME} is yours! go visit Opensea.io to view it.`
        );
        setClaimingNft(false);
        dispatch(fetchData(blockchain.account));
      });
      }
    }
    
    blockchain.smartContract.methods
    // Change the method below depending on the phase of the mint
      .PublicMint(mintAmount)
      .send({
        gasLimit: String(totalGasLimit),
        to: CONFIG.CONTRACT_ADDRESS,
        from: blockchain.account,
        value: totalCostWei,
      })
      .once("error", (err) => {
        console.log(err);
        setFeedback("Sorry, something went wrong please try again later.");
        setClaimingNft(false);
      })
      .then((receipt) => {
        console.log(receipt);
        setFeedback(
          `WOW, the ${CONFIG.NFT_NAME} is yours! go visit Opensea.io to view it.`
        );
        setClaimingNft(false);
        dispatch(fetchData(blockchain.account));
      });
  };

  const decrementMintAmount = () => {
    let newMintAmount = mintAmount - 1;
    if (newMintAmount < 1) {
      newMintAmount = 1;
    }
    setMintAmount(newMintAmount);
  };

  const incrementMintAmount = () => {
    let newMintAmount = mintAmount + 1;
    if (newMintAmount > 3) {
      newMintAmount = 3;
    }
    setMintAmount(newMintAmount);
  };

  const getData = () => {
    if (blockchain.account !== "" && blockchain.smartContract !== null) {
      dispatch(fetchData(blockchain.account));
    }
  };

  const getConfig = async () => {
    const configResponse = await fetch("/config/config.json", {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });
    const config = await configResponse.json();
    SET_CONFIG(config);
  };

  useEffect(() => {
    getConfig();
  }, []);

  useEffect(() => {
    getData();
  }, [blockchain.account]);

  return (
    <div className="App">
      <header className="App-header">
        <div className='top-banner'>
          <div className='header-background'>
            <div className='header-logo'>
              <img src={headerLogo}></img>
            </div>
          </div>
        </div>
      </header>
      <div className="padding">
        <div className='mint-box'>
          <div className='mega-gif'>
            <img src={megaGif}></img>
          </div>
          <div >
            {blockchain.account === "" ||
            blockchain.smartContract === null ? 
            (
            <s.Container ai={"center"} jc={"center"}>
              <s.SpacerSmall />
                <div className='wallet-connect'>
                  <button className="wallet-connect-text" onClick={(e) => {
                      e.preventDefault();
                      dispatch(connect());
                      getData();
                    }}>  
                  </button>
                </div>
              {blockchain.errorMsg !== "" ? (
              <>
                <s.SpacerSmall />
                <s.TextDescription
                  style={{
                    textAlign: "center",
                    color: "var(--accent-text)",
                  }}
                >
                  {blockchain.errorMsg}
                </s.TextDescription>
              </>
                  ) : null}
              </s.Container>
              ) : 
              (
              <>
                <s.TextDescription
                  style={{
                    textAlign: "center",
                    display: "flex",
                    color: "var(--accent-text)",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {feedback}
                </s.TextDescription>
                <s.SpacerMedium />
                <s.Container ai={"center"} jc={"center"} fd={"row"}>
                  <StyledRoundButton
                    style={{ lineHeight: 0.4 }}
                    disabled={claimingNft ? 1 : 0}
                    onClick={(e) => {
                      e.preventDefault();
                      decrementMintAmount();
                    }}
                  >
                    -
                  </StyledRoundButton>
                  <s.SpacerMedium />
                  <s.TextDescription
                    style={{
                      textAlign: "center",
                      color: "var(--accent-text)",
                    }}
                  >
                    {mintAmount}
                  </s.TextDescription>
                  <s.SpacerMedium />
                  <StyledRoundButton
                    disabled={claimingNft ? 1 : 0}
                    onClick={(e) => {
                      e.preventDefault();
                      incrementMintAmount();
                    }}
                  >
                    +
                  </StyledRoundButton>
                </s.Container>
                <s.SpacerSmall />
                <s.Container ai={"center"} jc={"center"} fd={"row"}>
                  <div className='mint-button'>
                    <button disabled={claimingNft ? 1 : 0}
                    onClick={(e) => {
                      e.preventDefault();
                      claimNFTs();
                      getData();
                    }}>
                      <div className="mint-button-button"></div>
                    </button>
                  </div>
                </s.Container>
              </>
              )}
          </div>
          
        </div>
          <div className='wallet-connect-button'>
            <button onClick={(e) => {
                      e.preventDefault();
                      dispatch(connect());
                      getData();
                    }}><img src={walletConnectButton}></img></button>
          </div>
      </div>
            <div>
              <p id="wallet-address"></p>
            </div>
            <div className='mint-price'>
              <img src={mintPrice}></img>
            </div>
            
            <footer>
        <div className='footer'>
          <div className='bam-productions'>
            <button><img src={bamProductions}></img></button>
          </div>
          <div className='terms-and-conditions'>
            <button><img src={termsAndConditions}></img></button>
          </div>
          <div className='socials'>
            {/* <button><img src={openSeaButton}></img></button>
            <button><img src={twitterButton}></img></button>
            <button><img src={discordButton}></img></button> */}
          </div>
        </div>
          
      </footer>
      </div>  
  );
}

export default App;
