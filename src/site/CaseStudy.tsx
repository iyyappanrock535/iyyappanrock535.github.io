import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { personal } from '@/data/profile';
import { Storyboard } from './Mockups';

/*
 * Case study: AI video generation and automation platform.
 * Edit the text below to match your own decisions and results.
 */

const pipeline: [string, string][] = [
  ['Write the script', 'Gemini and Qwen3 (running locally through Ollama) generate the story script and scenes.'],
  ['Generate visuals', 'FLUX.2 Klein creates the images for each scene.'],
  ['Animate', 'LTX-2.3 animates the scenes. Racing videos are rendered in 3D with Three.js.'],
  ['Add voice', 'Sarvam is part of the model pipeline for the audio.'],
  ['Assemble', 'FFmpeg assembles the clips and audio into the final video.'],
  ['Check quality', 'Automated quality checks run before a video can move on.'],
  ['Approve and publish', 'A person approves each video before it is published.'],
];

const decisions: [string, string][] = [
  ['Queues between steps', 'Each generation step runs as a job on a Redis queue, so slow model work runs in the background and the steps stay independent.'],
  ['Local models where they fit', 'Qwen3 runs locally through Ollama, alongside Gemini, so the pipeline mixes local and hosted models.'],
  ['Quality checks and human approval', 'Automated checks catch problems first, and nothing is published until a person approves it.'],
];

const Box = ({ title, items, tone = '' }: { title: string; items: string[]; tone?: string }) => (
  <div className={`arch-box ${tone}`}>
    <b>{title}</b>
    <span>{items.join(' · ')}</span>
  </div>
);

const CaseStudy = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="case">
      <div className="wrap case-wrap">
        <a className="case-back" href="#work"><ArrowLeft size={16} aria-hidden="true" /> Back to portfolio</a>

        <header className="case-head">
          <p className="work-company">Case study · Personal project</p>
          <h1 className="h-display case-title">An AI pipeline for animated stories and 3D racing videos</h1>
          <p className="lede">{personal.summary}</p>
          <dl className="case-meta">
            <div><dt>Type</dt><dd>Personal project</dd></div>
            <div><dt>Output</dt><dd>Episodic animated stories and 3D racing videos</dd></div>
            <div><dt>When</dt><dd>Aug 2026 – Oct 2026</dd></div>
          </dl>
        </header>

        <div className="case-visual"><Storyboard /></div>

        <section className="case-sec">
          <h2 className="case-h2">The problem</h2>
          <p>
            Making an animated video by hand takes many separate jobs: writing, drawing, animating, voicing, editing
            and publishing.
            I built a pipeline that runs the chain from script generation through publishing, with quality checks
            and my approval before anything goes out.
          </p>
        </section>

        <section className="case-sec">
          <h2 className="case-h2">How an episode is made</h2>
          <ol className="steps">
            {pipeline.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
          </ol>
        </section>

        <section className="case-sec">
          <h2 className="case-h2">Architecture</h2>
          <div className="arch" aria-label="Architecture diagram">
            <div className="arch-col">
              <span className="arch-label">Control</span>
              <Box title="Dashboard" items={['React', 'TypeScript']} />
              <Box title="API" items={['Node.js', 'TypeScript']} />
              <Box title="Data" items={['PostgreSQL']} />
            </div>
            <div className="arch-arrow" aria-hidden="true" />
            <div className="arch-col">
              <span className="arch-label">Work</span>
              <Box title="Job queue" items={['Redis']} tone="hl" />
              <Box title="AI workers" items={['Python', 'FastAPI']} />
              <Box title="Models" items={['Gemini', 'Qwen3 via Ollama', 'Sarvam', 'FLUX.2 Klein', 'LTX-2.3']} />
              <Box title="3D renderer" items={['Three.js']} />
            </div>
            <div className="arch-arrow" aria-hidden="true" />
            <div className="arch-col">
              <span className="arch-label">Delivery</span>
              <Box title="Assembly" items={['FFmpeg']} />
              <Box title="Quality checks" items={['automated']} />
              <Box title="Approval" items={['manual review']} tone="hl" />
              <Box title="Publishing" items={['after approval']} />
            </div>
          </div>
          <p className="case-note">Built with Docker.</p>
        </section>

        <section className="case-sec">
          <h2 className="case-h2">Design decisions</h2>
          <div className="decisions">
            {decisions.map(([t, d]) => (
              <article key={t}><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </section>

        <section className="case-sec">
          <h2 className="case-h2">Tech stack</h2>
          <div className="chips">{personal.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
        </section>

        <a className="btn btn-solid case-cta" href="#contact">Talk to me about this project</a>
      </div>
    </main>
  );
};

export default CaseStudy;
