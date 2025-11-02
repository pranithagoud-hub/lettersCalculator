import {Component} from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {textInput: ''}

  onChangeInput = event => {
    this.setState({textInput: event.target.value})
  }

  render() {
    const {textInput} = this.state
    const lettersCount = textInput.length

    return (
      <div className="bg-container">
        <div className="calculator-container">
          <div className="text-section">
            <h1 className="heading">
              Calculate the <br /> Letters you enter
            </h1>

            <label htmlFor="phraseInput" className="label">
              Enter the phrase
            </label>

            <input
              type="text"
              id="phraseInput"
              className="input"
              placeholder="Enter the phrase"
              onChange={this.onChangeInput}
              value={textInput}
            />

            {/* ✅ Always show paragraph, starting from 0 */}
            <p className="letters-count">No.of letters: {lettersCount}</p>
          </div>

          <img
            src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
            alt="letters calculator"
            className="image"
          />
        </div>
      </div>
    )
  }
}

export default LettersCalculator
