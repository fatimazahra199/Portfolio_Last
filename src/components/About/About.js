import React, { useContext } from 'react';

import './About.css';
import { ThemeContext } from '../../contexts/ThemeContext';
import { aboutData } from '../../data/aboutData'



function About() {

    const { theme } = useContext(ThemeContext);
    return (
      <div
        className="about"
        id="about"
        style={{ backgroundColor: theme.secondary }}
      >
        {/* decorative shapes */}
        <div
          className="about-blob"
          style={{ backgroundColor: theme.primary }}
        ></div>
        <div
          className="about-ring"
          style={{ borderColor: theme.primary }}
        ></div>

        <div className="about-body">
          <div className="about-description">
            <h2 style={{ color: theme.primary }}>{aboutData.title}</h2>
            <div
              className="about-text-card"
              style={{
                borderColor: theme.primary,
                boxShadow: `8px 8px 0 ${theme.primary}`,
              }}
            >
              <p style={{ color: theme.tertiary80 }}>
                {aboutData.description1}
                <br />
                <br />
                {aboutData.description2}
              </p>
            </div>
          </div>

          <div className="about-img">
            <div
              className="about-window"
              style={{
                borderColor: theme.primary,
                boxShadow: `10px 10px 0 ${theme.primary}`,
                backgroundColor: theme.secondary,
              }}
            >
              <div
                className="about-window-bar"
                style={{ borderBottomColor: theme.primary }}
              >
                <span style={{ backgroundColor: theme.primary }}></span>
                <span style={{ backgroundColor: theme.primary, opacity: 0.6 }}></span>
                <span style={{ backgroundColor: theme.primary, opacity: 0.3 }}></span>
              </div>
              <img
                src={theme.aboutimg2}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    );
}

export default About