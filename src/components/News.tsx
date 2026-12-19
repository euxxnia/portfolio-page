import { type ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';

type NewsItem = {
  date: string;
  content: ReactNode;
};

// 접힌 상태에서 보이는 소식 수
const COLLAPSED_COUNT = 2;

// 최신 소식이 위로 오도록 맨 앞에 추가
const news: NewsItem[] = [
  {
    date: 'Dec 2026',
    content: (
      <>
        My first first-author paper, <b>ReScene</b>, was accepted to{' '}
        <b>CHI 2027</b>!
      </>
    ),
  },
  {
    date: 'Dec 2026',
    content: (
      <>
        Presented two works, <Link to="/works/14">PaSST</Link> and{' '}
        <Link to="/works/15">Personalized Interpretive Lens</Link>, at the SNU
        Design graduation exhibition.
      </>
    ),
  },
  {
    date: 'Jun 2026',
    content: (
      <>
        Spent the summer as a research intern at <b>POSTECH H2CI Lab</b>,
        advised by Prof. Eunkyung Jo.
      </>
    ),
  },
  {
    date: 'Jan 2026',
    content: (
      <>
        Spent the winter as a research intern at <b>KAIST KIXLAB</b>, advised by
        Prof. Juho Kim.
      </>
    ),
  },
  {
    date: 'Jan 2025',
    content: (
      <>
        Started as an undergraduate research intern at <b>SNU HCIL</b>, advised
        by Prof. Jinwook Seo.
      </>
    ),
  },
];

const News = () => {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = news.length - COLLAPSED_COUNT;
  const visibleNews = expanded ? news : news.slice(0, COLLAPSED_COUNT);

  return (
    <section className="news">
      <div className="newsHeader">
        <h2 className="sectionTitle">News</h2>
        {hiddenCount > 0 && (
          <button
            type="button"
            className={`newsToggle ${expanded ? 'newsToggleOpen' : ''}`}
            aria-expanded={expanded}
            aria-controls="newsList"
            onClick={() => {
              setExpanded(!expanded);
            }}
          >
            {expanded ? 'Show less' : 'Show all'}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.5 6L8 10.5L12.5 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
      <ul className="newsList" id="newsList">
        {visibleNews.map((item, index) => (
          <li className="newsItem" key={index}>
            <span className="newsDate">{item.date}</span>
            <span className="newsText">{item.content}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default News;
