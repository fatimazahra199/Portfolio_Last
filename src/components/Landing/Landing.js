import React, { useContext } from 'react';
import { Button } from '@material-ui/core';
import { NavHashLink as NavLink } from 'react-router-hash-link';
import { makeStyles } from '@material-ui/core/styles';

import './Landing.css';
import { ThemeContext } from '../../contexts/ThemeContext';
import { headerData } from '../../data/headerData';
import { socialsData } from '../../data/socialsData';

import {
    FaLinkedin,
    FaGithub,
} from 'react-icons/fa';

function Landing() {
    const { theme, drawerOpen } = useContext(ThemeContext);

    const useStyles = makeStyles((t) => ({
        resumeBtn: {
            color: theme.primary,
            borderRadius: '30px',
            textTransform: 'inherit',
            textDecoration: 'none',
            width: '160px',
            fontSize: '1rem',
            fontWeight: '500',
            height: '50px',
            fontFamily: 'var(--primaryFont)',
            border: `2px solid ${theme.primary}`,
            transition: '150ms ease-out',
            '&:hover': {
                backgroundColor: theme.primary,
                color: theme.secondary,
            },
            [t.breakpoints.down('sm')]: {
                width: '180px',
            },
        },
        contactBtn: {
            backgroundColor: theme.primary,
            color: theme.secondary,
            borderRadius: '30px',
            textTransform: 'inherit',
            textDecoration: 'none',
            width: '160px',
            height: '50px',
            fontSize: '1rem',
            fontWeight: '500',
            fontFamily: 'var(--primaryFont)',
            border: `2px solid ${theme.primary}`,
            boxShadow: `4px 4px 0 ${theme.tertiary}`,
            transition: '150ms ease-out',
            '&:hover': {
                backgroundColor: theme.primary,
                color: theme.secondary,
                transform: 'translate(2px, 2px)',
                boxShadow: `2px 2px 0 ${theme.tertiary}`,
            },
            [t.breakpoints.down('sm')]: {
                display: 'none',
            },
        },
    }));

    const classes = useStyles();

    return (
      <div className="landing" style={{ backgroundColor: theme.background }}>
        <div className="landing--container">
          {/* decorative shapes */}
          <div
            className="landing--blob"
            style={{ backgroundColor: theme.primary }}
          ></div>
          <div
            className="landing--ring"
            style={{ borderColor: theme.primary }}
          ></div>

          <div className="landing--content" style={{ color: theme.tertiary }}>
            <h6
              className="landing--title"
              style={{
                color: theme.primary,
                borderColor: theme.primary,
                backgroundColor: theme.secondary,
              }}
            >
              {headerData.title}
            </h6>
            <h1>{headerData.name}</h1>
            <p>{headerData.desciption}</p>

            <div className="landing--buttons">
              {headerData.resumePdf && (
                <a
                  href={headerData.resumePdf}
                  download="resume"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button className={classes.resumeBtn}>Download CV</Button>
                </a>
              )}
              <NavLink
                to="/#contacts"
                smooth={true}
                spy="true"
                duration={2000}
              >
                <Button className={classes.contactBtn}>Contact</Button>
              </NavLink>
            </div>

            <div className="landing--socials">
              {socialsData.linkedIn && (
                <a
                  href={socialsData.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="landing--social-link"
                  style={{
                    color: theme.primary,
                    borderColor: theme.primary,
                  }}
                >
                  <FaLinkedin
                    className="landing--social"
                    aria-label="LinkedIn"
                  />
                </a>
              )}
              {socialsData.github && (
                <a
                  href={socialsData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="landing--social-link"
                  style={{
                    color: theme.primary,
                    borderColor: theme.primary,
                  }}
                >
                  <FaGithub
                    className="landing--social"
                    aria-label="GitHub"
                  />
                </a>
              )}
            </div>
          </div>

          <div
            className="landing--img-wrap"
            style={{ opacity: `${drawerOpen ? "0" : "1"}` }}
          >
            <div
              className="landing--img-back"
              style={{ borderColor: theme.primary }}
            ></div>
            <img
              src={headerData.image}
              alt=""
              className="landing--img"
              style={{
                borderColor: theme.secondary,
                boxShadow: `12px 12px 0 ${theme.primary}`,
              }}
            />
          </div>
        </div>
      </div>
    );
}

export default Landing;