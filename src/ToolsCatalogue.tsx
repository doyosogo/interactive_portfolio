import { Fragment, useRef, useState, type MouseEvent } from 'react'
import { projectHash, projects, type Project } from './projects'
import { toolCategories, tools, type ToolCategory } from './tools'
import { Window } from './windows'

const categories = Object.keys(toolCategories) as ToolCategory[]

export function ToolsCatalogue({ onOpenProject }: {
  onOpenProject: (event: MouseEvent<HTMLAnchorElement>, project: Project) => void
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ToolCategory | ''>('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const search = useRef<HTMLInputElement>(null)

  const matches = (nextQuery: string, nextCategory: ToolCategory | '') => {
    const term = nextQuery.trim().toLowerCase()
    return tools.filter(tool =>
      (!nextCategory || tool.category === nextCategory) &&
      [tool.name, ...(tool.aliases ?? [])].some(name => name.toLowerCase().includes(term)),
    )
  }

  const results = matches(query, category)

  function updateFilters(nextQuery: string, nextCategory: ToolCategory | '') {
    setQuery(nextQuery)
    setCategory(nextCategory)
    if (selectedId && !matches(nextQuery, nextCategory).some(tool => tool.id === selectedId)) {
      setSelectedId(null)
    }
  }

  return (
    <section id="tools" aria-labelledby="tools-heading">
      <h2 id="tools-heading">Tools</h2>
      <p className="filter-summary">Tools I’m familiar with through projects, university work, design and development.</p>
      <div className="window tool-filters">
        <label>
          Search tools
          <input ref={search} type="search" value={query} onChange={event => updateFilters(event.target.value, category)} />
        </label>
        <label>
          Category
          <select value={category} onChange={event => updateFilters(query, event.target.value as ToolCategory | '')}>
            <option value="">All categories</option>
            {categories.map(id => <option key={id} value={id}>{toolCategories[id]}</option>)}
          </select>
        </label>
        <button type="button" className="button" onClick={() => {
          updateFilters('', '')
          setSelectedId(null)
          search.current?.focus()
        }}>Reset filters</button>
      </div>
      <p className="tool-results" role="status">
        {results.length
          ? `${results.length} ${results.length === 1 ? 'tool' : 'tools'}`
          : '0 tools found. Try a different search or reset the filters.'}
      </p>
      <div className="tool-groups">
        {categories.map(id => {
          const entries = results.filter(tool => tool.category === id)
          if (!entries.length) return null
          return (
            <Window key={id} title={toolCategories[id]} heading="h3" className="tool-group">
              <ul className="tool-entries">
                {entries.map(tool => {
                  const selected = selectedId === tool.id
                  const detailId = `tool-detail-${tool.id}`
                  return (
                    <Fragment key={tool.id}>
                      <li>
                        <button
                          type="button"
                          className="button"
                          aria-pressed={selected}
                          aria-controls={selected ? detailId : undefined}
                          onClick={() => setSelectedId(selected ? null : tool.id)}
                        >{tool.name}</button>
                      </li>
                      {selected && (
                        <li className="tool-detail">
                          <div id={detailId} role="region" aria-labelledby={`${detailId}-title`}>
                            <h4 id={`${detailId}-title`}>{tool.name}</h4>
                            <p>{tool.description}</p>
                            {tool.context && <p>{tool.context}</p>}
                            {tool.projects && (
                              <ul className="tool-project-links">
                                {projects.filter(project => tool.projects?.includes(project.id)).map(project => (
                                  <li key={project.id}>
                                    <a
                                      id={`tool-${tool.id}-project-${project.id}`}
                                      href={projectHash(project)}
                                      onClick={event => onOpenProject(event, project)}
                                    >{project.name} case study</a>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </li>
                      )}
                    </Fragment>
                  )
                })}
              </ul>
            </Window>
          )
        })}
      </div>
    </section>
  )
}
