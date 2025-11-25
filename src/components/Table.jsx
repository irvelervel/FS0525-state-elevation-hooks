import { ListGroup } from 'react-bootstrap'

// ora Table riceve 2 prop:
// - selectedFromApp
// - changeAppState

const Table = function (props) {
  // state = {
  //   selected: '', // ma poi diventerà 'Uno", 'Due' oppure 'Tre'
  // }

  const checkSelected = (value) =>
    value === props.selectedFromApp ? 'selezionato' : ''

  return (
    <>
      <ListGroup className="text-dark">
        <ListGroup.Item
          onClick={() => props.changeAppState('Uno')}
          className={checkSelected('Uno')}
        >
          Uno
        </ListGroup.Item>
        <ListGroup.Item
          onClick={() => props.changeAppState('Due')}
          className={checkSelected('Due')}
        >
          Due
        </ListGroup.Item>
        <ListGroup.Item
          onClick={() => props.changeAppState('Tre')}
          className={checkSelected('Tre')}
        >
          Tre
        </ListGroup.Item>
      </ListGroup>
      <p className="mt-3">Stato del componente: {props.selectedFromApp}</p>
    </>
  )
}

export default Table
