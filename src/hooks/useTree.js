import { useEffect, useState } from 'react'
import axios from 'axios'

const useTree = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [trees, setTrees] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios('/trees.json')
        setTrees(response.data)
      } 
      catch (e) {
        setError(e)
      } 
      finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return { loading, error, trees }
}

export default useTree