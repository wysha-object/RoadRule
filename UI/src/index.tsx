import 'assets/styles/index.scss'
import LogoIcon from 'components/icon/logo-icon'
import TMLogo from 'assets/images/TM.svg'
import CloseSvg from 'assets/images/close.svg'
import { RulesClipboardContext, UIToolModeContext } from 'context'
import { ModRegistrar } from 'cs2/modding'
import { Button, Tooltip } from 'cs2/ui'
import {
  clearSelectedLaneIndex,
  setToolStateCmd,
  useGetToolStateCmd,
} from 'hooks/cmd'
import { useTranslate } from 'hooks/translate'
import LanePanel from 'pages/lane-panel'
import MainPanel from 'pages/main-panel'
import { useCallback, useEffect, useState } from 'react'
import { LaneRulesValue, ToolState, UIToolMode } from 'types'
import BasePage from 'components/base/base-page'

const register: ModRegistrar = (moduleRegistry) => {
  moduleRegistry.append('GameTopLeft', () => <App />)
  moduleRegistry.append('Menu', () => <Warn />)
}

function App() {
  const { t } = useTranslate()

  const toolState = useGetToolStateCmd()
  const [mode, setMode] = useState<UIToolMode>(UIToolMode.MasterLane)
  const [laneRulesValue, setLaneRulesValue] = useState<LaneRulesValue | null>(
    null,
  )

  const floatingButtonClickHandler = useCallback(() => {
    if (toolState !== ToolState.Disabled) {
      setToolStateCmd(ToolState.Disabled)
    } else {
      setToolStateCmd(ToolState.Choosing)
    }
  }, [toolState])

  useEffect(() => {
    clearSelectedLaneIndex()
  }, [mode])

  return (
    <div className='road-rule-root'>
      <UIToolModeContext.Provider value={[mode, setMode]}>
        <RulesClipboardContext.Provider
          value={{ value: laneRulesValue, setClipboard: setLaneRulesValue }}
        >
          <Tooltip tooltip={t('RoadRule')}>
            <Button variant='floating' onSelect={floatingButtonClickHandler}>
              <LogoIcon />
            </Button>
          </Tooltip>
          <MainPanel />
          <LanePanel />
        </RulesClipboardContext.Provider>
      </UIToolModeContext.Provider>
    </div>
  )
}

function Warn() {
  const [show, setShow] = useState(true)
  return (
    <BasePage
      style={{
        display: show ? undefined : 'none',
        left: '1em',
      }}
      header={
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0 0.5em',
          }}
        >
          Road Rule
          <Button
            variant='round'
            onSelect={() => setShow(false)}
            style={{
              width: '1.5em',
              height: '1.5em',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '-1em',
            }}
          >
            <CloseSvg />
          </Button>
        </div>
      }
      className='road-rule-root'
    >
      <div
        style={{ maxWidth: '100%', width: '40em', padding: '1em' }}
        className='backdrop-blur'
      >
        The old Traffic Light Manager, Road Rule mods will no longer be
        maintained. Please switch to Traffic Manager and unsubscribe from the
        old mods as soon as possible.
        <div style={{ maxWidth: '100%', display: 'flex', margin: '1em 0 0 0' }}>
          <TMLogo style={{ width: '20em', height: '20em' }} />
          <div
            style={{
              flex: '1 0 0',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '1em',
            }}
          >
            <span>mod id: 171681</span>
            <span style={{ maxWidth: '100%' }}>
              Features can be disabled in the settings for compatibility with
              any other mod. A compatibility preset is available for Traffic
              Lights Enhancement (TLE).
            </span>
            <span style={{ maxWidth: '100%' }}>
              This mod requires I18n EveryWhere. After subscribing to this mod
              and its dependency, restart the game, even if you were already
              subscribed to I18n EveryWhere.
            </span>
          </div>
        </div>
      </div>
    </BasePage>
  )
}

export default register
