import React, { CSSProperties } from 'react';
import {
  additionalFeature,
  additionalFeatureHeader,
  breadcrumb,
  breadcrumbItem,
  button,
  buttonMain,
  buttonRoutes,
  buttons,
  cardsRow,
  columnReverseMobile,
  container,
  darkBack,
  feature,
  featureHeader,
  featureNumber,
  feedback,
  feedbackItem,
  feedbackItemDoubleQuote,
  feedbackItemText,
  feedbackLink,
  feedbackPerson,
  feedbackPersonDate,
  feedbackPersonImage,
  feedbackPersonName,
  footer,
  footerLinks,
  grayBack,
  header,
  imageContainer,
  linearBack,
  logo,
  mainBanner,
  mainBannerText,
  mainBannerText1,
  mainBannerText2,
  mainBannerText2Br,
  mainBannerText3,
  mainBannerText3P,
  partner,
  partnerRow,
  row,
  rowHeader,
  rowImage,
  rowImageBigHeight,
  rowReversed,
  rowText,
  social,
  tinyRow,
  triangle,
  underlinedLink,
  video,
  videoContainer,
} from './splavy_detail.module.scss';
import { foodConfig, routesConfig, splavyBirdVideo } from '../../config';

import ContactUs from '../../components/splavy/ContactUs';
import { HeadFC } from 'gatsby';
import HowToGetToUs from '../../components/splavy/HowToGetToUs';
import Layout from '../../components/Layout';
import Seo from '../../components/Seo';
import SplavyFooter from '../../components/splavy/Footer';
import { StaticImage } from 'gatsby-plugin-image';
import TwoDays from '../../components/splavy/routes/TwoDays';
import DayNight from '../../components/splavy/routes/DayNight';
import CompanyItem from '../../components/splavy/routes/CompanyItem';

const kerd = () => {
  return (
    <Layout>
      <div
        className={container}
        style={{ paddingTop: 0 }}
      >
        <nav
          aria-label='breadcrumb'
          style={{ marginTop: 10 }}
        >
          <ol className={breadcrumb}>
            <li className={breadcrumbItem}>
              <a href='/splavy/'>Пронские сплавы</a>
            </li>
            <li className={breadcrumbItem}>/</li>
            <li
              className={breadcrumbItem}
              aria-current='page'
            >
              {routesConfig.oneDay.title}
            </li>
          </ol>
        </nav>
      </div>

      <div className={mainBanner}>
        <StaticImage
          style={{ position: 'absolute', zIndex: 0, height: '100%', width: '100%' }}
          src={'../../images/Splav/Prony/1day.jpg'}
          alt={'Пронские сплавы '}
        />
        <div style={{ position: 'absolute', zIndex: 1, height: '100%', width: '100%', backgroundColor: '#03040299' }}>
          <div className={container}>
            <div className={mainBannerText}>
              <div className={`${mainBannerText1} headerFont`}>
                <h1>{routesConfig.oneDay.title}</h1>
              </div>
              <div className={`${mainBannerText3} headerText`}>
                <div>
                  <p className={mainBannerText3P}>
                    {routesConfig.oneDay.description}
                    <br />
                  </p>
                </div>
              </div>
              <ContactUs />
            </div>
          </div>
        </div>
      </div>

      <div
        className={grayBack}
        style={{ marginTop: 0 }}
      >
        <div
          className={container}
          style={{
            paddingTop: 40,
            paddingBottom: 20,
          }}
        >
          <h2
            className={`${rowHeader} headerFont`}
            style={{ marginBottom: 0 }}
          >
            Цена
          </h2>
          <div
            className={`${row}`}
            style={{ textAlign: 'center' }}
          >
            <div
              className={`${mainBannerText3} headerText`}
              style={{ width: '100%' }}
            >
              <div>
                {routesConfig.oneDay.price}
                <div style={{ fontSize: 12 }}>
                  *Бронирование производится по 50% предоплате. <br /> **В случае отказа более чем за 7 дней до мероприятия, предоплата
                  возвращается в полном объеме
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={container}
        style={{
          paddingTop: 40,
          paddingBottom: 20,
        }}
      >
        <h2 className={`${rowHeader} headerFont`}>🚣‍♂️ Примерная программа сплава</h2>
        <div className={`${row} ${rowReversed}`}>
          <div>
            <StaticImage
              className={rowImage}
              width={800}
              src={'../../images/Splav/1day/1day.jpeg'}
              alt={'Пронские сплавы - Сплав Кердь-Проня (2 Дня) - 1 день'}
            />
          </div>
          <div className={rowText}>
            10:00 – встреча в Глемпинге "Берег" в Пронске, подготовка к сплаву
            <br />
            10:30 - трансфер до места старта
            <br />
            11:00 - инструктаж и начало сплава на байдарках
            <br />
            13:00 - обед на стоянке, отдых
            <br />
            14:00 - сплав на байдарках
            <br />
            16:00 – прибытие на финиш
            <br />
            <br />
            <i>
              * утренние однодневные сплавы организуем по будням и в субботу
              <br />
              <br />* по воскресеньям мы организуем однодневные сплавы под закат. Программа та же, только встречается в 16:00, а к финишу
              подходим любуясь закатами отражающимися в волнах широкой Прони
            </i>
          </div>
        </div>
      </div>

      <div className={container}>
        <h2 className={`${rowHeader} headerFont`}>В цену входит</h2>

        <div className={row}>
          <div>
            <b style={{ fontSize: '18px', textAlign: 'justify' }}>🚣‍♂️ Оборудование для сплава</b>
            <p style={{ fontSize: '18px', textAlign: 'justify' }}>
              Байдарки в собранном виде, гермомешки, спасжилеты, в т.ч. детские, дождевики
            </p>
            <b style={{ fontSize: '18px', textAlign: 'justify' }}>🍲 Горячее питание</b>
            <p style={{ fontSize: '18px', textAlign: 'justify' }}>
              <b style={{ fontSize: '14px' }}>обед</b> <span style={{ fontSize: '14px' }}>(или ужин в случае сплава под закат)</span>:{' '}
              {foodConfig.lunch}
              <br />
              <i style={{ fontSize: '14px' }}>{foodConfig.note}</i>
            </p>
            <b style={{ fontSize: '18px', textAlign: 'justify' }}>🚍 Трансфер</b>
            <p style={{ fontSize: '18px', textAlign: 'justify' }}>Трансфер от Пронска к месту старта</p>
            <b style={{ fontSize: '18px', textAlign: 'justify' }}>🕵️‍♂️ Сопровождение в пути</b>
            <p style={{ fontSize: '18px', textAlign: 'justify' }}>Наш гид будет с вами на всём маршруте</p>
          </div>
        </div>
      </div>

      <div className={container}>
        <div className='container text'>
          <h2 className={`${rowHeader} headerFont`}>Что взять с собой</h2>
          <div className={row}>
            <div>
              <b style={{ fontSize: '18px', textAlign: 'justify' }}>💧 Питьевая вода</b>
              <p style={{ fontSize: '18px', textAlign: 'justify' }}>в удобной бутылке или нескольких маленьких</p>
              <b style={{ fontSize: '18px', textAlign: 'justify' }}>🧢 Запасная одежда</b>
              <p style={{ fontSize: '18px', textAlign: 'justify' }}>
                обувь в байдарку (сланцы, кроксы), резиновые сапоги, головной убор, солнцезащитные очки
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={container}>
        <div className={videoContainer}>{splavyBirdVideo}</div>
      </div>

      <HowToGetToUs />

      <div className={container}>
        <h2
          id='routes'
          className={`${rowHeader} headerFont`}
        >
          Также может быть интересно
        </h2>
        <div
          className={`${row} ${cardsRow}`}
          style={{ alignItems: 'start' }}
        >
          <DayNight />
          <TwoDays />
          <CompanyItem />
        </div>
      </div>
      <SplavyFooter style={{ marginTop: 80 }} />
    </Layout>
  );
};

export default kerd;

export const Head: HeadFC = ({ location }) => (
  <Seo
    title='Однодневный сплав по рекам Кердь и Проня — Пронские сплавы'
    description='Однодневный сплав на байдарках по Керди и Проне с инструктором, горячим обедом, оборудованием и трансфером из Пронска. Программа, цена и что взять с собой.'
    pathname={location.pathname}
    image='/images/splavy-cover.jpg'
    imageAlt='Однодневный сплав на байдарках по рекам Кердь и Проня'
  />
);
