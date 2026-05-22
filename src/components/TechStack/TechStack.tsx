'use client';

import React, { useState } from 'react';
import { siteConfig } from '@/src/config/site';
import './TechStack.css';

// Importing icons individually as recommended for bundle size
import ReactOriginal from "devicons-react/icons/ReactOriginal";
import NodejsOriginal from "devicons-react/icons/NodejsOriginal";
import MongodbOriginal from "devicons-react/icons/MongodbOriginal";
import ExpressOriginal from "devicons-react/icons/ExpressOriginal";
import JavascriptOriginal from "devicons-react/icons/JavascriptOriginal";
import TypescriptOriginal from "devicons-react/icons/TypescriptOriginal";
import GraphqlPlain from "devicons-react/icons/GraphqlPlain";
import NextjsOriginal from "devicons-react/icons/NextjsOriginal";
import RailsPlain from "devicons-react/icons/RailsPlain";
import ReduxOriginal from "devicons-react/icons/ReduxOriginal";
import SolidityOriginal from "devicons-react/icons/SolidityOriginal";
import RustOriginal from "devicons-react/icons/RustOriginal";
import CplusplusOriginal from "devicons-react/icons/CplusplusOriginal";
import PythonOriginal from "devicons-react/icons/PythonOriginal";
import GoOriginal from "devicons-react/icons/GoOriginal";
import CsharpOriginal from "devicons-react/icons/CsharpOriginal";
import MysqlOriginal from "devicons-react/icons/MysqlOriginal";
import SqliteOriginal from "devicons-react/icons/SqliteOriginal";
import RedisOriginal from "devicons-react/icons/RedisOriginal";
import DockerOriginal from "devicons-react/icons/DockerOriginal";
import FlutterOriginal from "devicons-react/icons/FlutterOriginal";
import JavaOriginal from "devicons-react/icons/JavaOriginal";
import KotlinOriginal from "devicons-react/icons/KotlinOriginal";
import ObjectivecPlain from "devicons-react/icons/ObjectivecPlain";
import SwiftOriginal from "devicons-react/icons/SwiftOriginal";

const iconMap: Record<string, React.ComponentType<any>> = {
  react: ReactOriginal,
  nodejs: NodejsOriginal,
  mongodb: MongodbOriginal,
  express: ExpressOriginal,
  js: JavascriptOriginal,
  ts: TypescriptOriginal,
  graphql: GraphqlPlain,
  nextjs: NextjsOriginal,
  rails: RailsPlain,
  redux: ReduxOriginal,
  solidity: SolidityOriginal,
  rust: RustOriginal,
  cpp: CplusplusOriginal,
  python: PythonOriginal,
  go: GoOriginal,
  csharp: CsharpOriginal,
  sql: MysqlOriginal,
  nosql: SqliteOriginal,
  redis: RedisOriginal,
  docker: DockerOriginal,
  flutter: FlutterOriginal,
  java: JavaOriginal,
  kotlin: KotlinOriginal,
  objc: ObjectivecPlain,
  swift: SwiftOriginal,
};

const TechIcon = ({ icon }: { icon: string }) => {
  const IconComponent = iconMap[icon];

  return (
    <div className="tech-icon-container">
      <div className="tech-icon-inner">
        {IconComponent ? <IconComponent size="40" /> : <span>?</span>}
      </div>
    </div>
  );
};

const TechStack = () => {
  const { techStackData } = siteConfig;
  const [activeTab, setActiveTab] = useState('web-mobile');

  return (
    <section className="tech-stack">
      <div className="tech-header">
        <h2 className="tech-title">
          {techStackData.title} <span className="gradient-text">{techStackData.titleGradient}</span>
        </h2>
      </div>

      <div className="tech-tabs">
        {techStackData.categories.map((cat) => (
          <button
            key={cat.id}
            className={`tech-tab ${activeTab === cat.id ? 'active' : ''}`}
            onClick={() => setActiveTab(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="tech-content">
        {techStackData.content[activeTab as keyof typeof techStackData.content] ? (
          <div className="tech-categories-grid">
            {techStackData.content[activeTab as keyof typeof techStackData.content].map((cat, idx) => (
              <div key={idx} className="tech-category-row">
                <div className="tech-category-sidebar">
                  <div className="tech-category-label">{cat.category}</div>
                </div>
                <div className="tech-items-grid">
                  {cat.techs.map((tech, techIdx) => (
                    <div key={techIdx} className="tech-item">
                      <TechIcon icon={tech.icon} />
                      <span className="tech-name">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="tech-empty">Coming Soon</div>
        )}
      </div>
    </section>
  );
};

export default TechStack;
